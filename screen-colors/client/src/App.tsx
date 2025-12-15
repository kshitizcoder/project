import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./commonUi/Navbar";
import MainLayout from "./pages/MainLayout";

import WhiteScreen from "./pages/colorScreen/WhiteScreen";
import BlueScreen from "./pages/colorScreen/BlueScreen";
import PinkScreen from "./pages/colorScreen/PinkScreen";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        {/* Redirect root */}
        <Route path="/" element={<Navigate to="/en/white-screen" />} />

        {/* Language-based routes */}
        <Route path="/:lang" element={<MainLayout />}>
          <Route path="white-screen" element={<WhiteScreen />} />
          <Route path="blue-screen" element={<BlueScreen />} />
          <Route path="pink-screen" element={<PinkScreen />} />
        </Route>

        {/* Fallback */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

// import { useEffect } from "react";
// import { BrowserRouter, Routes, Route, useParams } from "react-router-dom";
// import { useTranslation } from "react-i18next";
// import MainScreen from "./components/MainScreen";
// import "./i18n";
// import Navbar from "./commonUi/Navbar";

// const availableLanguages = ["en", "fr", "pt", "tr", "pl"];

// const LocalizedApp = () => {
//   const { lang } = useParams();
//   const { i18n } = useTranslation();

//   useEffect(() => {
//     const newLang = lang && availableLanguages.includes(lang) ? lang : "en";

//     if (i18n.language !== newLang) {
//       i18n.changeLanguage(newLang);
//     }
//   }, [lang, i18n]);

//   return <MainScreen />;
// };

// function App() {
//   return (
//     <BrowserRouter>
//       <Navbar />
//       <Routes>
//         {/* Route for specific languages like /fr, /pt, etc. */}
//         <Route path="/" element={<LocalizedApp />} />
//         <Route path="/:lang" element={<LocalizedApp />} />
//         {/* Default route for / (will set lang to 'en') */}
//       </Routes>
//     </BrowserRouter>
//   );
// }

// export default App;
