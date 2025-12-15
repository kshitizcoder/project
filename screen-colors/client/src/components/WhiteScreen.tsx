// src/components/WhiteScreen.tsx

import React, { useState, useCallback, useMemo } from "react";

// Define the available screen colors and their corresponding Tailwind classes
const colorOptions: { name: string; class: string }[] = [
  { name: "White", class: "bg-white" },
  { name: "Black", class: "bg-black" },
  { name: "Red", class: "bg-red-600" },
  { name: "Blue", class: "bg-blue-600" },
  { name: "Green", class: "bg-green-600" },
  { name: "Yellow", class: "bg-yellow-400" },
];

interface WhiteScreenProps {
  initialColorName?: string;
}

const WhiteScreen: React.FC<WhiteScreenProps> = ({
  initialColorName = "White",
}) => {
  // State to hold the currently selected color name (e.g., 'White')
  const [currentName, setCurrentName] = useState(initialColorName);

  // Function to request or exit fullscreen mode
  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch((err) => {
        // Fallback alert for browsers that block or don't support fullscreen
        alert(`Error: Cannot enter full-screen mode. ${err.message}`);
      });
    } else {
      document.exitFullscreen();
    }
  }, []);

  // Use a memoized value to find the corresponding Tailwind class for the current color
  const currentColorClass = useMemo(() => {
    const color = colorOptions.find((opt) => opt.name === currentName);
    return color ? color.class : "bg-white"; // Default to white class if not found
  }, [currentName]);

  // Determine text color based on background (simple contrast logic)
  const textColorClass = ["Black", "Blue", "Red", "Green"].includes(currentName)
    ? "text-white"
    : "text-gray-800";

  return (
    // The main container. It uses the dynamic Tailwind class and sets full viewport height.
    // The cursor-pointer class suggests interactivity.
    <div
      className={`min-h-screen w-full flex flex-col items-center pt-8 cursor-pointer ${currentColorClass}`}
      onClick={toggleFullscreen}
    >
      {/* The Control Panel: Stop click propagation so panel clicks don't toggle fullscreen */}
      <div
        className="p-4 md:p-6 bg-white/10 rounded-lg shadow-xl backdrop-blur-sm"
        onClick={(e) => e.stopPropagation()}
      >
        <h1 className={`text-2xl md:text-3xl font-bold mb-2 ${textColorClass}`}>
          {currentName.toUpperCase()} Screen
        </h1>
        <p className={`text-sm mb-4 ${textColorClass}`}>
          Click anywhere outside this panel to toggle Fullscreen.
        </p>

        <div className="flex flex-wrap justify-center gap-2">
          {colorOptions.map((color) => (
            <button
              key={color.name}
              onClick={() => setCurrentName(color.name)}
              className={`
                px-4 py-2 text-sm font-medium rounded-full transition-colors duration-150
                ${
                  color.name === currentName
                    ? "bg-blue-500 text-white shadow-lg shadow-blue-500/50" // Active button style
                    : "bg-gray-100 text-gray-800 hover:bg-gray-200" // Inactive button style
                }
              `}
            >
              {color.name} Screen
            </button>
          ))}
        </div>
      </div>

      {/* Other content can go here, like explanation text */}
      <p className={`mt-8 text-sm opacity-50 ${textColorClass}`}>
        Tool by Gemini AI. Built with React, TypeScript, and Tailwind CSS.
      </p>
    </div>
  );
};

export default WhiteScreen;
