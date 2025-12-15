import { useEffect, useState } from "react";
import Timer from "./Timer";

const WordGuessHeader = ({
  gameWinModal,
  setTimeTaken,
  isCorrect,
  seconds,
  setSeconds,
}: {
  gameWinModal: boolean;
  isCorrect: boolean;
  setTimeTaken: React.Dispatch<React.SetStateAction<string>>;
  seconds: number;
  setSeconds: React.Dispatch<React.SetStateAction<number>>;
}) => {
  let level;

  const [currentLevel, setCurrentLevel] = useState<number>(0);
  useEffect(() => {
    level = localStorage.getItem("currentLocalIndex");

    setCurrentLevel(Number(level));
  }, [currentLevel, gameWinModal]);

  return (
    <div className="mt-5">
      <h1 className=" text-3xl md:text-4xl text-gray-800 font-bold text-center">
        Word Guess Game
      </h1>

      <div className="flex items-start">
        <h5 className="text-3xl font-semibold text-center bg-secondary shadow-[0px_5px_0px_-1px_rgba(0,115,153,1)] w-fit mx-auto px-7 rounded-full text-gray-900 mt-4">
          Level {currentLevel + 1}
        </h5>
      </div>
      <div className="flex  justify-center mt-4">
        <Timer
          isCorrect={isCorrect}
          setTimeTaken={setTimeTaken}
          seconds={seconds}
          setSeconds={setSeconds}
        />
      </div>
    </div>
  );
};

export default WordGuessHeader;
