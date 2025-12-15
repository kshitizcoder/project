import React, { useState, useCallback, useEffect } from "react";
import { useTranslation } from "react-i18next";
import TopBar from "./TopBar";
import ColorControls from "./ColorControls";
import DownloadPanel from "./DownloadPanel";
import { colorOptions, type ColorOption } from "../data/colors";

const initialColor = colorOptions.find((c) => c.name === "White")!;

const MainScreen: React.FC = () => {
  const { t } = useTranslation();
  const [currentColor, setCurrentColor] = useState<ColorOption>(initialColor);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const primaryColors = colorOptions.filter((c) =>
    ["White", "Black", "Red", "Green", "Blue"].includes(c.name)
  );

  // --- FULLSCREEN LOGIC ---

  const handleFullscreenChange = useCallback(() => {
    setIsFullscreen(!!document.fullscreenElement);
  }, []);

  useEffect(() => {
    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () => {
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
    };
  }, [handleFullscreenChange]);

  const toggleFullscreen = useCallback(() => {
    const rootElement = document.documentElement;

    if (!document.fullscreenElement) {
      rootElement.requestFullscreen().catch((err) => {
        console.error(`Error requesting fullscreen: ${err.message}`);
      });
    } else {
      document.exitFullscreen();
    }
  }, []);

  // --- RENDERING LOGIC ---

  // const titleTextColor = useMemo(() => {
  //   const darkColors = [
  //     "Black",
  //     "Red",
  //     "Green",
  //     "Blue",
  //     "Purple",
  //     "Zoom Lighting",
  //   ];
  //   return darkColors.includes(currentColor.name)
  //     ? "text-white"
  //     : "text-gray-800";
  // }, [currentColor]);

  // Conditional Fullscreen Overlay
  if (isFullscreen) {
    return (
      <div
        className={`min-h-screen w-full ${currentColor.colorClass} cursor-none`}
        onClick={toggleFullscreen}
      ></div>
    );
  }

  // Normal view
  return (
    <div className="min-h-screen bg-gray-50">
      <TopBar />

      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-light text-center mb-10 text-gray-800">
          {t(currentColor.name)} {t("screen_suffix")}
        </h1>

        <div className="flex justify-center space-x-12">
          {/* LEFT SIDE: Side Panel Controls */}
          <div className="hidden lg:block w-48 pt-6">
            <ColorControls
              currentHex={currentColor.hex}
              setCurrentColor={setCurrentColor}
            />
          </div>

          {/* CENTER: Main Display Area */}
          <div className="flex flex-col items-center">
            {/* The Display Box */}
            <div
              className={`w-[400px] h-[300px] md:w-[600px] md:h-[450px] relative p-1 bg-[${currentColor.hex}] shadow-xl rounded-lg
                          transition-all duration-300 ${currentColor.colorClass} shadow-2xl shadow-gray-300`}
            >
              {/* Fullscreen Button */}
              <button
                onClick={toggleFullscreen}
                className="absolute bottom-2 right-2 p-1 text-white bg-black/30 rounded hover:bg-black/50 transition-colors"
                title={t("fullscreen_title")}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4"
                  />
                </svg>
              </button>
            </div>

            {/* Primary Color Selection */}
            <div className="flex space-x-3 mt-8">
              {primaryColors.map((color) => (
                <button
                  key={color.name}
                  onClick={() => setCurrentColor(color)}
                  className={`flex flex-col items-center group transition-transform duration-200 ${
                    color.name === currentColor.name
                      ? "scale-105"
                      : "hover:scale-105"
                  }`}
                >
                  <div
                    className={`w-16 h-16 rounded-lg ${color.colorClass} shadow-md`}
                  ></div>
                  <span
                    className={`mt-2 text-sm ${
                      color.name === currentColor.name
                        ? "font-bold text-blue-600"
                        : "text-gray-700"
                    }`}
                  >
                    {t(color.name)} {t("screen_suffix")}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* RIGHT SIDE: Download Panel */}
          <div className="hidden lg:block pt-6">
            <DownloadPanel currentColor={currentColor} />
          </div>
        </div>
      </main>
    </div>
  );
};

export default MainScreen;

// import React, { useState, useCallback, useEffect } from "react"; // Import useEffect
// import TopBar from "./TopBar";
// import ColorControls from "./ColorControls";
// import DownloadPanel from "./DownloadPanel";
// import { colorOptions, type ColorOption } from "../data/colors";

// const initialColor = colorOptions.find((c) => c.name === "White")!;

// const MainScreen: React.FC = () => {
//   const [currentColor, setCurrentColor] = useState<ColorOption>(initialColor);
//   // 1. New state to track fullscreen status
//   const [isFullscreen, setIsFullscreen] = useState(false);

//   // Filter the main selection buttons
//   const primaryColors = colorOptions.filter((c) =>
//     ["White", "Black", "Red", "Green", "Blue"].includes(c.name)
//   );

//   // --- FULLSCREEN LOGIC ---

//   // Event handler for browser fullscreen changes (F11, Esc, etc.)
//   const handleFullscreenChange = useCallback(() => {
//     // Check if any element is currently in fullscreen mode
//     setIsFullscreen(!!document.fullscreenElement);
//   }, []);

//   // Set up and clean up the fullscreen change listener
//   useEffect(() => {
//     document.addEventListener("fullscreenchange", handleFullscreenChange);
//     // document.addEventListener('webkitfullscreenchange', handleFullscreenChange); // for Safari
//     // document.addEventListener('mozfullscreenchange', handleFullscreenChange); // for Firefox
//     // document.addEventListener('msfullscreenchange', handleFullscreenChange); // for IE

//     return () => {
//       document.removeEventListener("fullscreenchange", handleFullscreenChange);
//       //   document.removeEventListener('webkitfullscreenchange', handleFullscreenChange);
//       //   document.removeEventListener('mozfullscreenchange', handleFullscreenChange);
//       //   document.removeEventListener('msfullscreenchange', handleFullscreenChange);
//     };
//   }, [handleFullscreenChange]);

//   // Function to request or exit fullscreen mode
//   const toggleFullscreen = useCallback(() => {
//     const rootElement = document.documentElement; // Target the entire page

//     if (!document.fullscreenElement) {
//       rootElement.requestFullscreen().catch((err) => {
//         alert(`Error: Cannot enter full-screen mode. ${err.message}`);
//       });
//       // State will be updated by handleFullscreenChange listener
//     } else {
//       document.exitFullscreen();
//       // State will be updated by handleFullscreenChange listener
//     }
//   }, []);

//   // --- RENDERING LOGIC ---

//   // Determine text color for the title based on background
//   // const titleTextColor = useMemo(() => {
//   //   const darkColors = [
//   //     "Black",
//   //     "Red",
//   //     "Green",
//   //     "Blue",
//   //     "Purple",
//   //     "Zoom Lighting",
//   //   ];
//   //   return darkColors.includes(currentColor.name)
//   //     ? "text-white"
//   //     : "text-gray-800";
//   // }, [currentColor]);

//   // 2. Conditional Fullscreen Overlay Component
//   if (isFullscreen) {
//     return (
//       <div
//         className={`min-h-screen w-full ${currentColor.colorClass} cursor-none`}
//         onClick={toggleFullscreen} // Click anywhere to exit fullscreen
//       ></div>
//     );
//   }

//   // 3. Normal view (when isFullscreen is false)
//   return (
//     <div className="min-h-screen bg-gray-50">
//       <TopBar />

//       <main className="container mx-auto px-4 py-8">
//         <h1 className="text-4xl font-light text-center mb-10 text-gray-800">
//           {currentColor.name} Screen
//         </h1>

//         <div className="flex justify-center space-x-12">
//           {/* LEFT SIDE: Side Panel Controls */}
//           <div className="hidden lg:block w-48 pt-6">
//             <ColorControls
//               currentHex={currentColor.hex}
//               setCurrentColor={setCurrentColor}
//             />
//           </div>

//           {/* CENTER: Main Display Area */}
//           <div className="flex flex-col items-center">
//             {/* The Display Box */}
//             <div
//               className={`w-[400px] h-[300px] md:w-[600px] md:h-[450px] relative p-1 bg-[${currentColor.hex}] shadow-xl rounded-lg
//                           transition-all duration-300 ${currentColor.colorClass} shadow-2xl shadow-gray-300`}
//             >
//               {/* Optional Fullscreen Button inside the box */}
//               <button
//                 onClick={toggleFullscreen}
//                 className="absolute bottom-2 right-2 p-1 text-white bg-black/30 rounded hover:bg-black/50 transition-colors"
//                 title="Toggle Fullscreen"
//               >
//                 {/* SVG icon remains the same */}
//                 <svg
//                   xmlns="http://www.w3.org/2000/svg"
//                   className="h-6 w-6"
//                   fill="none"
//                   viewBox="0 0 24 24"
//                   stroke="currentColor"
//                   strokeWidth={2}
//                 >
//                   <path
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4"
//                   />
//                 </svg>
//               </button>
//             </div>

//             {/* Primary Color Selection (The 5 squares below the box) */}
//             <div className="flex space-x-3 mt-8">
//               {primaryColors.map((color) => (
//                 <button
//                   key={color.name}
//                   onClick={() => setCurrentColor(color)}
//                   className={`flex flex-col items-center group transition-transform duration-200 ${
//                     color.name === currentColor.name
//                       ? "scale-105"
//                       : "hover:scale-105"
//                   }`}
//                 >
//                   <div
//                     className={`w-16 h-16 rounded-lg ${color.colorClass} shadow-md`}
//                   ></div>
//                   <span
//                     className={`mt-2 text-sm ${
//                       color.name === currentColor.name
//                         ? "font-bold text-blue-600"
//                         : "text-gray-700"
//                     }`}
//                   >
//                     {color.name} Screen
//                   </span>
//                 </button>
//               ))}
//             </div>
//           </div>

//           {/* RIGHT SIDE: Download Panel */}
//           <div className="hidden lg:block pt-6">
//             <DownloadPanel currentColor={currentColor} />
//           </div>
//         </div>
//       </main>
//     </div>
//   );
// };

// export default MainScreen;
