import { Link } from "react-router-dom";

import startSoundEff from "../assets/correct.mp3";
const WordGuess = () => {
  const startSound = new Audio(startSoundEff);
  return (
    <section className="w-[80%] mx-auto  px-5 mt-9 flex flex-col items-center justify-center h-screen">
      <div>
        <h1 className="text-center text-3xl md:text-4xl font-bold text-gray-800">
          Play Word Guess Game
        </h1>
        <div className="flex justify-center items-center flex-col mt-7 gap-8">
          <Link
            onClick={() => startSound.play()}
            to="/word-guess-game"
            className="bg-primary overflow-visible text-gray-900  shadow-[0px_10px_0px_-1px_#b36200]   px-10 py-2 text-2xl font-semibold rounded-full"
          >
            PLay
          </Link>

          <button className="text-2xl cursor-pointer hover:text-primary transition-colors ease-in duration  font-medium px-7 py-1 text-gray-700 rounded-full">
            <span className="underline ">How to Play?</span> 👇🏽
          </button>
        </div>
      </div>
    </section>
  );
};

export default WordGuess;
