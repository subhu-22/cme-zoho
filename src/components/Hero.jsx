import React, { useState, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import RightPanel1 from './RightPanel1';
import RightPanel2 from './RightPanel2'; // Import the new floating card panel

// --- Define the Carousel Slides Data ---
const slidesData = [
    {
        id: 0,
        tag: "Trusted by 100+ million users worldwide",
        title: "The Operating System for Business",
        body: "Run your entire business with 45+ integrated applications. From sales and marketing to finance and HR, Zoho has everything you need to succeed.",
        rightPanel: <RightPanel1 />,
    },
    {
        id: 1,
        tag: "Specialized Tools for Every Department",
        title: "Empower Your Teams with Focused Solutions",
        body: "Move beyond basic suites. Give every department the specialized tools they need to master their workflows, from project tracking to instant communication and data insights.",
        rightPanel: <RightPanel2 />,
    },
];

const Hero = () => {
    const [currentSlide, setCurrentSlide] = useState(0);

    // Auto-advance logic (Optional: Uncomment to enable auto-play)
    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % slidesData.length);
        }, 8000); // Change slide every 8 seconds

        return () => clearInterval(timer);
    }, []);

    const currentContent = slidesData[currentSlide];

    return (
        <section className="relative bg-gradient-to-t from-yellow-50/20 to-yellow-50 dark:from-gray-900 dark:to-gray-800 py-20 overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-12">
                    
                    {/* -------------------- LEFT SIDE (Text Content) -------------------- */}
                    <div className="space-y-8 relative h-[450px]"> {/* Set height to prevent layout shift */}
                        
                        {/* Map over all content but only show the active slide */}
                        {slidesData.map((slide, index) => (
                            <div
                                key={slide.id}
                                // Absolute positioning stacks the slides for fade transition
                                className={`absolute top-0 left-0 w-full transition-opacity duration-1000 ease-in-out ${
                                    index === currentSlide ? 'opacity-100' : 'opacity-0 pointer-events-none'
                                }`}
                            >
                                <div className="inline-block mb-8">
                                    <span className="bg-rose-100 dark:bg-rose-900/30 text-rose-600 dark:text-rose-400 px-4 py-2 rounded-full text-sm font-medium">
                                        {slide.tag}
                                    </span>
                                </div>

                                <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white leading-tight mb-6">
                                    {slide.title}
                                </h1>

                                <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed mb-8">
                                    {slide.body}
                                </p>
                                
                                {/* Static Action Buttons (You might want to change these per slide too) */}
                                <div className="flex flex-wrap gap-4">
                                    <a href="#" className="bg-rose-600 hover:bg-rose-700 text-white px-8 py-4 rounded-lg font-semibold text-lg inline-flex items-center space-x-2 transition-all">
                                        <span>Get Started Free</span>
                                        <ArrowRight className="w-5 h-5" />
                                    </a>
                                    <a href="#" className="border-2 border-gray-300 dark:border-gray-600 hover:border-rose-600 dark:hover:border-rose-400 text-gray-700 dark:text-gray-200 px-8 py-4 rounded-lg font-semibold text-lg transition-all">
                                        Watch Demo
                                    </a>
                                </div>
                            </div>
                        ))}
                        
                        {/* Static Metrics (kept outside the transitioning part) */}
                        <div className="absolute bottom-0 flex items-center space-x-8 pt-4">
                            {/* ... Your 100M+, 180+, 45+ metrics code ... */}
                        </div>

                    </div>

                    {/* -------------------- RIGHT SIDE (Visual Content) -------------------- */}
                    <div className="relative">
                        {slidesData.map((slide, index) => (
                            <div
                                key={`panel-${slide.id}`}
                                // Stacks panels and uses opacity for smooth cross-fade
                                className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                                    index === currentSlide ? 'opacity-100' : 'opacity-0 pointer-events-none'
                                }`}
                            >
                                {slide.rightPanel}
                            </div>
                        ))}
                    </div>
                </div>
                
                {/* -------------------- CONTROLS (Bottom) -------------------- */}
                {/* <div className="flex justify-center mt-12 space-x-3">
                    {slidesData.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => setCurrentSlide(index)}
                            className={`h-3 w-3 rounded-full transition-colors duration-300 ${
                                index === currentSlide ? 'bg-rose-600 dark:bg-rose-400' : 'bg-gray-400 dark:bg-gray-600 hover:bg-rose-300 dark:hover:bg-rose-700'
                            }`}
                            aria-label={`Go to slide ${index + 1}`}
                        />
                    ))}
                </div> */}
                
            </div>
        </section>
    );
};

export default Hero;