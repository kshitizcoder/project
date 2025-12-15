import React from "react";
import { useTranslation } from "react-i18next";
import { colorOptions, type ColorOption } from "../data/colors";

interface ColorControlsProps {
  currentHex: string;
  setCurrentColor: (color: ColorOption) => void;
}

const sideColors = colorOptions.filter((c) =>
  ["Yellow", "Orange", "Pink", "Purple", "Zoom Lighting"].includes(c.name)
);

const ColorControls: React.FC<ColorControlsProps> = ({
  currentHex,
  setCurrentColor,
}) => {
  const { t } = useTranslation();

  return (
    <div className="w-full flex flex-col space-y-2">
      {sideColors.map((color) => (
        <button
          key={color.name}
          onClick={() => setCurrentColor(color)}
          className={`
            flex items-center space-x-3 text-left p-1 rounded-lg
            hover:bg-gray-100 transition-colors duration-150
            ${
              color.hex === currentHex
                ? "font-semibold text-blue-600"
                : "text-gray-700"
            }
          `}
        >
          {/* Color Swatch */}
          <div className={`w-6 h-6 rounded ${color.colorClass}`}></div>

          <span className="text-sm">
            {t(color.name)} {t("screen_suffix")}
          </span>
        </button>
      ))}
    </div>
  );
};

export default ColorControls;
