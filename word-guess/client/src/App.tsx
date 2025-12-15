import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import WordGuess from "./pages/WordGuess";
import WordGuessGame from "./games/wordGuess/WordGuessGame";
import Navbar from "./commonUi/Navbar";

import "react-simple-toasts/dist/style.css";
import "react-simple-toasts/dist/theme/dark.css";
import "react-simple-toasts/dist/theme/success.css";
import "react-simple-toasts/dist/theme/failure.css";

const App = () => {
  return (
    <>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/word-guess" element={<WordGuess />} />
          <Route path="/word-guess-game" element={<WordGuessGame />} />
        </Routes>
      </BrowserRouter>
    </>
  );
};

export default App;
