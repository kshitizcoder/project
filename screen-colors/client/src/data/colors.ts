// src/data/colors.ts

export const colorOptions: { name: string; colorClass: string; hex: string }[] =
  [
    {
      name: "White",
      colorClass: "bg-white border border-gray-300",
      hex: "#FFFFFF",
    },
    { name: "Black", colorClass: "bg-black", hex: "#000000" },
    { name: "Red", colorClass: "bg-red-600", hex: "#DC2626" },
    { name: "Green", colorClass: "bg-green-600", hex: "#16A34A" },
    { name: "Blue", colorClass: "bg-blue-600", hex: "#2563EB" },
    // Side panel colors
    { name: "Yellow", colorClass: "bg-yellow-400", hex: "#FACC15" },
    { name: "Orange", colorClass: "bg-orange-500", hex: "#F97316" },
    { name: "Pink", colorClass: "bg-pink-300", hex: "#F9A8D4" },
    { name: "Purple", colorClass: "bg-purple-700", hex: "#6D28D9" },
    { name: "Zoom Lighting", colorClass: "bg-stone-200", hex: "#E7E5E4" },
  ];

export type ColorOption = (typeof colorOptions)[0];

// Example Resolutions for the dropdown
// src/data/colors.ts (UPDATED)

// ... (Existing ColorOption definition and colorOptions array) ...

export const resolutions = [
  "1080p (1920x1080)",
  "1440p (2560x1440)",
  "2K (2048x1080)",
  "4K (3840x2160)",
  "8K (7680x4320)",
  // "Custom",
];

export const resolutionMap: {
  [key: string]: { width: number; height: number };
} = {
  "1080p (1920x1080)": { width: 1920, height: 1080 },
  "1440p (2560x1440)": { width: 2560, height: 1440 },
  "2K (2048x1080)": { width: 2048, height: 1080 },
  "4K (3840x2160)": { width: 3840, height: 2160 },
  "8K (7680x4320)": { width: 7680, height: 4320 },
};

export const defaultResolution = resolutionMap["1080p (1920x1080)"];
