import { useEffect } from "react";
import { Outlet, useParams, Navigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

const availableLanguages = ["en", "fr", "pt", "tr", "pl"];

const MainLayout = () => {
  const { lang } = useParams();
  const { i18n } = useTranslation();

  useEffect(() => {
    const newLang = lang && availableLanguages.includes(lang) ? lang : "en";
    if (i18n.language !== newLang) {
      i18n.changeLanguage(newLang);
    }
  }, [lang, i18n]);

  if (!lang || !availableLanguages.includes(lang)) {
    return <Navigate to="/en/white-screen" replace />;
  }

  return <Outlet />;
};

export default MainLayout;
