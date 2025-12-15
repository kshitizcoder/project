import React, { useState, useCallback } from "react";
import { useTranslation } from "react-i18next";
import {
  type ColorOption,
  resolutions,
  resolutionMap,
  defaultResolution,
} from "../data/colors";

interface DownloadPanelProps {
  currentColor: ColorOption;
}

const DownloadPanel: React.FC<DownloadPanelProps> = ({ currentColor }) => {
  const { t } = useTranslation();
  const [resolution, setResolution] = useState(resolutions[0]);
  const [width, setWidth] = useState(defaultResolution.width);
  const [height, setHeight] = useState(defaultResolution.height);
  const isCustom = resolution === "Custom";

  const handleResolutionChange = useCallback(
    (e: React.ChangeEvent<HTMLSelectElement>) => {
      const newResolution = e.target.value;
      setResolution(newResolution);

      if (newResolution !== "Custom" && resolutionMap[newResolution]) {
        const { width, height } = resolutionMap[newResolution];
        setWidth(width);
        setHeight(height);
      }
    },
    []
  );

  const handleDownload = useCallback(() => {
    if (width <= 0 || height <= 0) {
      alert(t("error.invalid_dim"));
      return;
    }

    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.fillStyle = currentColor.hex;
    ctx.fillRect(0, 0, width, height);

    const imageURL = canvas.toDataURL("image/png");

    const link = document.createElement("a");
    link.href = imageURL;
    link.download = `${currentColor.name
      .toLowerCase()
      .replace(" ", "-")}-screen-${width}x${height}.png`;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    canvas.remove();
  }, [width, height, currentColor.hex, currentColor.name, t]);

  return (
    <div className="w-64 space-y-4">
      <h3 className="text-md font-semibold text-gray-700">
        {t("download_panel.title")}
      </h3>

      {/* Resolution Dropdown */}
      <select
        value={resolution}
        onChange={handleResolutionChange}
        className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-500 text-sm"
      >
        {resolutions.map((res) => (
          <option key={res} value={res}>
            {res === "Custom" ? t("download_panel.custom_res") : res}
          </option>
        ))}
      </select>

      {/* Custom Size Inputs */}
      <div className="flex space-x-2">
        <input
          type="number"
          value={width}
          onChange={(e) => setWidth(Number(e.target.value))}
          disabled={!isCustom}
          className={`w-1/2 p-2 border border-gray-300 rounded text-sm text-center focus:outline-none focus:ring-1 focus:ring-blue-500 ${
            !isCustom ? "bg-gray-100 text-gray-500 cursor-not-allowed" : ""
          }`}
          placeholder={t("download_panel.width_placeholder")}
        />
        <span className="self-center text-gray-500">px</span>
        <input
          type="number"
          value={height}
          onChange={(e) => setHeight(Number(e.target.value))}
          disabled={!isCustom}
          className={`w-1/2 p-2 border border-gray-300 rounded text-sm text-center focus:outline-none focus:ring-1 focus:ring-blue-500 ${
            !isCustom ? "bg-gray-100 text-gray-500 cursor-not-allowed" : ""
          }`}
          placeholder={t("download_panel.height_placeholder")}
        />
        <span className="self-center text-gray-500">px</span>
      </div>

      {/* Download Button */}
      <button
        onClick={handleDownload}
        className="w-full py-2 bg-blue-500 text-white font-medium rounded hover:bg-blue-600 transition-colors duration-150 shadow-md"
      >
        {t("download_panel.download_btn")}
      </button>

      {/* Hex Code Display */}
      <div className="flex items-center space-x-2 border p-2 rounded bg-gray-50">
        <span
          className="w-5 h-5 rounded-full"
          style={{ backgroundColor: currentColor.hex }}
        ></span>
        <span className="font-mono text-gray-800">{currentColor.hex}</span>
      </div>
    </div>
  );
};

export default DownloadPanel;
