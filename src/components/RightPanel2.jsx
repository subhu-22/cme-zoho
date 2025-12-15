// RightPanel2.jsx - Final Cluster with Boundary Clearance (No Overlap)
import React from 'react';

// Card Component (Styling is maintained)
const Card = ({ title, description, className, icon, bgColor, iconColor }) => (
  <div 
    className={`absolute p-4 rounded-xl transition-all duration-500 hover:scale-105 hover:shadow-2xl ${className} ${bgColor}`}
    style={{ boxShadow: '5px 15px 30px rgba(0, 0, 0, 0.15)' }} 
  >
    <div className={`text-3xl mb-2 ${iconColor} flex items-center justify-center w-10 h-10 rounded-lg bg-white/70 backdrop-blur-sm`}>
      {icon}
    </div>
    <div className="font-semibold text-gray-900 dark:text-white mt-1 text-base">{title}</div>
    <div className="text-xs text-gray-600 dark:text-gray-400">{description}</div>
  </div>
);

const RightPanel2 = () => (
  // Height maintained at 500px for generous spacing
  <div className="relative h-[500px] w-full"> 
    
    {/* Card 1: Top Center-Left (Moved down to prevent overlap on the next section/navbar) */}
    <Card
      title="Project"
      description="Task Management"
      icon="🛠️"
      bgColor="bg-blue-100/90 dark:bg-blue-900/40"
      // Increased top value from top-10 to top-16 (for more vertical space)
      className="top-16 left-[10%] w-44 -rotate-6 z-40 transform hover:translate-y-[-8px]"
    />

    {/* Card 2: Mid-Top Right (Adjusted to maintain visual flow) */}
    <Card
      title="SalesIQ"
      description="Live Chat"
      icon="💡"
      bgColor="bg-red-100/90 dark:bg-red-900/40"
      // Adjusted top value to keep relative position to Card 1
      className="top-24 right-[3%] w-40 rotate-6 z-40 transform hover:translate-y-[-8px]"
    />
    
    {/* Card 3: Center-Mid (Vertical Align) - No boundary conflict, no change */}
    <Card
      title="Connect"
      description="Team Messaging"
      icon="💬"
      bgColor="bg-green-100/90 dark:bg-green-900/40"
      className="top-1/2 left-1/3 w-48 -rotate-1 z-30 transform -translate-y-1/2 hover:translate-y-[-8px]"
    />
    
    {/* Card 4: Bottom Left (Pushed up for bottom clearance) */}
    <Card
      title="Books"
      description="Accounting & Payroll"
      icon="💰"
      bgColor="bg-yellow-100/90 dark:bg-yellow-900/40"
      // Increased bottom value from bottom-20 to bottom-24
      className="bottom-16 left-0 w-52 rotate-10 z-20 transform hover:translate-y-[-8px]"
    />
    
    {/* Card 5: Bottom Right (Pushed up for bottom clearance) */}
    <Card
      title="People"
      description="HR Management"
      icon="🧑‍🤝‍🧑"
      bgColor="bg-purple-100/90 dark:bg-purple-900/40"
      // Increased bottom value from bottom-10 to bottom-16
      className="bottom-16 right-0 w-48 -rotate-8 z-10 transform hover:translate-y-[-8px]"
    />

    {/* Decorative element (Centered) */}
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-rose-300 dark:bg-rose-900/30 rounded-full blur-3xl opacity-20 z-0"></div>
  </div>
);
export default RightPanel2;