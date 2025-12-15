import React from "react";
import { useTranslation } from "react-i18next";
import { useNavigate, useParams } from "react-router-dom";

const languages = [
  { code: "en", name: "English" },
  { code: "fr", name: "Français" },
  { code: "pt", name: "Português" },
  { code: "tr", name: "Türkçe" },
  { code: "pl", name: "Polski" },
];

const TopBar: React.FC = () => {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const currentLangCode = i18n.language || "en";

  const handleLanguageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newLang = e.target.value;
    // Navigate to the new URL path (e.g., change /fr to /en)
    navigate(`/${newLang}`);
  };

  return (
    <nav className="flex justify-between items-center py-4 px-8 bg-transparent text-gray-700">
      {/* Left side */}
      <div className="flex space-x-6 items-center">
        <span className="text-xl font-bold text-gray-800">WS</span>
        <button className="text-sm hover:text-blue-600 transition">
          {t("feedback")}
        </button>
      </div>

      {/* Right side - Language Dropdown */}
      <div>
        <select
          value={currentLangCode}
          onChange={handleLanguageChange}
          className="text-sm p-1 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
        >
          {languages.map((lang) => (
            <option key={lang.code} value={lang.code}>
              {lang.name}
            </option>
          ))}
        </select>
      </div>
    </nav>
  );
};

export default TopBar;
