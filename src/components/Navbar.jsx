import { useState } from 'react';
import { 
    ChevronDown, ChevronUp, ChevronRight, Moon, Sun, Menu, X, Search, 
    FlaskConical, GraduationCap, Pill, HeartPulse, Stethoscope, Syringe, GlassWater
} from 'lucide-react';

// --- Configuration Data: Soft, Light Mode-Friendly Palette (Green, Red, Blue) ---
const projectColorMap = {
    // ILPATSIM: Clean, professional green/teal (softer than before)
    'ilpatsim': { base: 'emerald', text: 'emerald-600', bg: 'emerald-50', ring: 'emerald-400', customBg: 'bg-emerald-600' }, 
    
    // ZYDUS: Controlled, soft red/rose (no aggressive borders)
    'zydus': { base: 'rose', text: 'rose-600', bg: 'rose-50', ring: 'rose-400' },
    
    // Respiverse: Calm, soft blue/cyan
    'respiverse': { base: 'cyan', text: 'cyan-600', bg: 'cyan-50', ring: 'cyan-400' },

    // CME Assessment Group: Coordinated colors for the rest
    'emerald-cme': { base: 'green', text: 'green-600', bg: 'green-50', ring: 'green-400' },
    'sky-cme': { base: 'sky', text: 'sky-600', bg: 'sky-50', ring: 'sky-400' },
    'amber-cme': { base: 'amber', text: 'amber-600', bg: 'amber-50', ring: 'amber-400' },
    'indigo-cme': { base: 'indigo', text: 'indigo-600', bg: 'indigo-50', ring: 'indigo-400' },
    'pink-cme': { base: 'pink', text: 'pink-600', bg: 'pink-50', ring: 'pink-400' },
    
    // Default fallback
    'default': { base: 'gray', text: 'gray-600', ring: 'gray-300', bg: 'gray-50' },
};

// --- Project Data (Using specific color keys) ---
const projectData = [
    {
        id: 'ilpatsim',
        name: 'ILPATSIM', 
        desc: 'Integrated Laboratory Platform for Advanced Simulation',
        icon: FlaskConical,
        color: 'ilpatsim', // Specific key
        subProjects: [
            { id: 'zydus', name: 'ZYDUS', desc: 'Pharmaceutical research and testing platform.', icon: Pill, color: 'zydus' },
            { id: 'respiverse', name: 'Respiverse', desc: 'Respiratory disease simulation and analysis.', icon: GlassWater, color: 'respiverse' },
        ],
    },
    {
        id: 'CMEAssessment',
        name: 'CME Assessment', 
        desc: 'Centralized continuing medical education system',
        icon: GraduationCap,
        color: 'emerald-cme',
        subProjects: [
            { id: 'hfpioneer', name: 'HF pioneers', desc: 'Heart Failure specialty assessment modules.', icon: HeartPulse, color: 'sky-cme'},
            { id: 'Gastrpro', name: 'Gastro-pro', desc: 'Gastroenterology professional development.', icon: Stethoscope, color: 'amber-cme' },
            { id: 'Nephro', name: 'Nephrodialogues', desc: 'Nephrology expert discussion series.', icon: Stethoscope, color: 'indigo-cme' },
            { id: 'Endodialogues', name: 'Endodialogues', desc: 'Endocrinology knowledge sharing platform.', icon: Syringe, color: 'pink-cme' },
        ],
    },
];

// --- Generic Tailwind Class Generator (Crucial Update for Light Mode) ---
const getDynamicColorClasses = (colorKey, darkMode) => {
    const map = projectColorMap[colorKey] || projectColorMap['default'];
    
    if (map.customBg) {
        // --- Logic for the Main ILPATSIM Card ---
        if (!darkMode) {
            // LIGHT MODE: White background, use accent colors only for ring/text
            return {
                bg: 'bg-white', // Use white/light background
                text: `text-${map.base}-600`, // Stronger accent text for icon/title
                borderRing: `border-gray-200 dark:border-gray-700 ring-${map.ring} dark:ring-${map.ring}`, // Use ring for main color cue
                hoverBorder: `hover:border-${map.base}-400`,
                descColor: `text-gray-600`,
                badgeBg: `bg-${map.base}-100 text-${map.base}-700`,
                iconBg: `bg-${map.base}-50`,
            };
        } else {
            // DARK MODE: Use deep background for strong contrast
            return {
                bg: `bg-${map.base}-700`, // Deep color in dark mode
                text: 'text-white',
                borderRing: `border-transparent ring-${map.ring}`,
                hoverBorder: 'hover:border-transparent',
                descColor: `text-${map.base}-100 dark:text-${map.base}-200`,
                badgeBg: `bg-${map.base}-600/80 text-white`,
                iconBg: `bg-${map.base}-600`,
            };
        }
    }
    
    // --- Logic for Sub-Project Cards (Always light background in light mode) ---
    const baseColor = map.base;
    return {
        bg: `bg-white dark:bg-${baseColor}-950/50`, // White in light, subtle dark in dark
        text: `text-${baseColor}-600 dark:text-${baseColor}-400`,
        borderRing: `border-${baseColor}-200 dark:border-${baseColor}-700 ring-${baseColor}-300 dark:ring-${baseColor}-700`,
        hoverBorder: `hover:border-${baseColor}-400`,
        descColor: 'text-gray-500 dark:text-gray-400',
        badgeBg: `bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300`,
        iconBg: `bg-${baseColor}-50 dark:bg-${baseColor}-900`,
    };
};
// --------------------------------------------------------------------------

const Navbar = ({ darkMode, toggleDarkMode }) => {
    const [isProductsOpen, setIsProductsOpen] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    
    const [selectedMainProject, setSelectedMainProject] = useState('ilpatsim');
    const [openDropdown, setOpenDropdown] = useState('ilpatsim');

    const activeProject = projectData.find(p => p.id === selectedMainProject) || projectData[0];

    // --- Dynamic Card Generation Logic ---
    const combinedCards = activeProject.id === 'ilpatsim'
        ? [
            // 1. Main ILPATSIM Card
            { 
                id: activeProject.id, 
                name: activeProject.name, 
                desc: activeProject.desc, 
                isMain: true, 
                icon: activeProject.icon,
                color: 'ilpatsim'
            },
            // 2. ILPATSIM Sub-projects
            ...activeProject.subProjects.map(sp => ({ ...sp, isMain: false, color: sp.color })),
        ]
        : activeProject.subProjects.map(sp => ({ ...sp, isMain: false, color: sp.color })); 

    // --- Rendering Functions ---
    const renderProjectLink = (mainProject) => {
        const isSelected = selectedMainProject === mainProject.id;
        // Using a soft pink/rose accent for the navigation list highlight
        const linkClass = isSelected 
            ? 'bg-rose-50 dark:bg-gray-700 text-rose-600 dark:text-rose-400' 
            : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700/50';
        const dropdownBorder = 'border-rose-200 dark:border-rose-800';

        return (
            <li key={mainProject.id}>
                <button 
                    onClick={() => {
                        setSelectedMainProject(mainProject.id);
                        setOpenDropdown(openDropdown === mainProject.id ? null : mainProject.id);
                    }}
                    className={`group flex items-center justify-between w-full p-2 rounded-md transition-colors ${linkClass}`}
                >
                    <span className="font-medium">{mainProject.name}</span>
                    {openDropdown === mainProject.id ? (
                        <ChevronDown className="w-4 h-4" />
                    ) : (
                        <ChevronRight className="w-4 h-4" />
                    )}
                </button>

                {openDropdown === mainProject.id && (
                    <ul className={`pl-4 mt-1 space-y-1 border-l-2 ${dropdownBorder}`}>
                        {mainProject.subProjects.map((subProject) => (
                            <li key={subProject.id}>
                                <a 
                                    href={`#${subProject.id}`} 
                                    className="block p-1 text-sm text-gray-600 dark:text-gray-400 hover:text-rose-600 dark:hover:text-rose-400 transition-colors"
                                >
                                    {subProject.name}
                                </a>
                            </li>
                        ))}
                    </ul>
                )}
            </li>
        );
    };

    const renderCard = (project) => {
        // Pass darkMode state to the class generator
        const colorClasses = getDynamicColorClasses(project.color, darkMode);
        const IconComponent = project.icon;
        
        const isMainIlpatsim = project.isMain && project.id === 'ilpatsim'; 

        // --- FINAL REFINED CARD STYLING ---
        const cardClasses = `
            block p-4 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 border 
            ${isMainIlpatsim && !darkMode ? colorClasses.bg : ''} 
            ${isMainIlpatsim && darkMode ? colorClasses.bg : ''}
            
            ${isMainIlpatsim && !darkMode // Light Mode Main Card: Light BG, prominent ring/border
                ? `${colorClasses.bg} border-gray-200 dark:border-gray-700 ring-4 ring-opacity-20 ${colorClasses.borderRing} hover:ring-opacity-40`
                : isMainIlpatsim && darkMode // Dark Mode Main Card: Dark BG, white text
                ? `${colorClasses.bg} text-white border-transparent`
                : `${colorClasses.bg} border-gray-200 dark:border-gray-700 ${colorClasses.hoverBorder} hover:shadow-lg`}
            
            ${!isMainIlpatsim && 'border ring-1 ring-transparent hover:ring-opacity-20 hover:ring-gray-300'}
        `;

        // Text and Icon colors based on the generated classes
        const iconColor = isMainIlpatsim && darkMode ? 'text-white' : colorClasses.text;
        const textColor = isMainIlpatsim && darkMode ? 'text-white' : 'text-gray-900 dark:text-gray-100';
        const descColor = isMainIlpatsim && darkMode ? colorClasses.descColor : colorClasses.descColor;
        const badgeBg = isMainIlpatsim && darkMode ? colorClasses.badgeBg : colorClasses.badgeBg;
        const iconBg = isMainIlpatsim && darkMode ? colorClasses.iconBg : colorClasses.iconBg;


        return (
            <a 
                key={project.id}
                href={`#${project.id}`}
                className={cardClasses}
            >
                <div className="flex items-center space-x-3 mb-2">
                    {IconComponent && (
                        <div className={`p-2 rounded-full ${iconBg}`}>
                            <IconComponent className={`w-5 h-5 ${iconColor}`} />
                        </div>
                    )}
                    
                    <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-center">
                            <div className={`font-bold transition-colors text-base ${textColor}`}>
                                {project.name}
                            </div>
                            {project.isMain && (
                                <span className={`text-xs font-semibold px-2 rounded-full ${badgeBg}`}>
                                    {project.id === 'ilpatsim' ? 'PLATFORM' : 'Main'}
                                </span>
                            )}
                        </div>
                    </div>
                </div>
                {/* Description */}
                <div className={`text-sm ${descColor} pl-8 -mt-2`}>
                    {project.desc}
                </div>
            </a>
        );
    };
    // ---------------------------------------------------

    return (
        <nav className="sticky top-0 z-50 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 shadow-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <div className="flex items-center">
                        <a href="/" className="flex items-center space-x-2">
                            <div className="w-8 h-8 bg-gradient-to-br from-rose-500 to-rose-600 rounded-lg flex items-center justify-center">
                                <span className="text-white font-bold text-lg">C</span>
                            </div>
                            <span className="text-xl font-bold text-gray-900 dark:text-white">CME</span>
                        </a>
                    </div>

                    {/* Desktop Navigation */}
                    <div className="hidden lg:flex items-center space-x-8">
                        {/* Projects Dropdown (Project Explorer) */}
                        <div className="relative">
                            <button 
                                onClick={() => setIsProductsOpen(!isProductsOpen)}
                                className={`flex items-center space-x-1 font-medium transition-colors 
                                    ${isProductsOpen 
                                        ? 'text-rose-600 dark:text-rose-400' 
                                        : 'text-gray-700 dark:text-gray-200 hover:text-rose-600 dark:hover:text-rose-400'
                                    }`}
                            > 
                                <span>Projects</span>
                                {isProductsOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                            </button>

                            {/* Mega Menu - Project Explorer Content */}
                            {isProductsOpen && (
                                <div className="absolute top-full left-0 mt-2 w-screen max-w-4xl -ml-40 bg-white dark:bg-gray-800 shadow-xl rounded-xl border border-gray-200 dark:border-gray-700 p-8">
                                    <div className="grid grid-cols-12 gap-8">
                                        {/* LEFT SIDE: Project List */}
                                        <div className="col-span-4">
                                            <h3 className="font-semibold text-gray-900 dark:text-white mb-4 text-sm uppercase tracking-wide">
                                                Main Projects
                                            </h3>
                                            <ul className="space-y-1">
                                                {projectData.map(renderProjectLink)}
                                            </ul>
                                        </div>

                                        {/* RIGHT SIDE: Conditional Card Display */}
                                        <div className="col-span-8 border-l border-gray-200 dark:border-gray-700 pl-8">
                                            <h3 className="font-semibold text-gray-900 dark:text-white mb-4 text-xl">
                                                {activeProject.name} Explorer
                                            </h3>
                                            <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">
                                                {activeProject.id === 'ilpatsim' 
                                                    ? 'Explore the main platform and its constituent simulation projects below:'
                                                    : 'Explore the specialty medical education modules below:'}
                                            </p>

                                            <div className="grid grid-cols-2 gap-4">
                                                {combinedCards.map(renderCard)}
                                            </div>

                                            {/* View all link for the active project */}
                                            <div className="mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
                                                <a href={`/projects/${activeProject.id}`} className="text-rose-600 dark:text-rose-400 font-medium hover:text-rose-700 dark:hover:text-rose-500 flex items-center text-sm">
                                                    View Dashboard for {activeProject.name} →
                                                </a>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                        
                        {/* Other desktop links */}
                        <a href="#" className="text-gray-700 dark:text-gray-200 hover:text-rose-600 dark:hover:text-rose-400 font-medium transition-colors">Business Software</a>
                        <a href="#" className="text-gray-700 dark:text-gray-200 hover:text-rose-600 dark:hover:text-rose-400 font-medium transition-colors">Resources</a>
                        <a href="#" className="text-gray-700 dark:text-gray-200 hover:text-rose-600 dark:hover:text-rose-400 font-medium transition-colors">Pricing</a>
                        <a href="#" className="text-gray-700 dark:text-gray-200 hover:text-rose-600 dark:hover:text-rose-400 font-medium transition-colors">Partners</a>
                    </div>

                    {/* Right Side Actions & Mobile Button */}
                    <div className="flex items-center space-x-4">
                        <div className="hidden lg:flex items-center space-x-4">
                            <button className="p-2 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors">
                                <Search className="w-5 h-5" />
                            </button>
                            <button onClick={toggleDarkMode} className="p-2 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors">
                                {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                            </button>
                            <a href="#" className="text-gray-700 dark:text-gray-200 hover:text-rose-600 dark:hover:text-rose-400 font-medium transition-colors">Sign In</a>
                            <a href="#" className="bg-rose-600 hover:bg-rose-700 text-white px-6 py-2 rounded-md font-medium transition-colors">Get Started</a>
                        </div>
                        
                        {/* Mobile Menu Button */}
                        <div className="flex lg:hidden items-center space-x-2">
                            <button onClick={toggleDarkMode} className="p-2 text-gray-600 dark:text-gray-300">
                                {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                            </button>
                            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="p-2 text-gray-600 dark:text-gray-300">
                                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMobileMenuOpen && (
                <div className="lg:hidden border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 px-4 py-6 space-y-4">
                    <a href="#" className="block text-gray-700 dark:text-gray-200 font-medium py-2">Projects</a>
                    <a href="#" className="block text-gray-700 dark:text-gray-200 font-medium py-2">Business Software</a>
                    <a href="#" className="block text-gray-700 dark:text-gray-200 font-medium py-2">Resources</a>
                    <a href="#" className="block text-gray-700 dark:text-gray-200 font-medium py-2">Pricing</a>
                    <a href="#" className="block text-gray-700 dark:text-gray-200 font-medium py-2">Partners</a>
                    <div className="pt-4 space-y-3">
                        <a href="#" className="block text-gray-700 dark:text-gray-200 font-medium py-2">Sign In</a>
                        <a href="#" className="block bg-rose-600 hover:bg-rose-700 text-white px-6 py-3 rounded-md font-medium text-center">Get Started</a>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;