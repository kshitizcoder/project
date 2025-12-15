import InputWordBox from "../../components/wordGuess/InputWordBox";
import ScrambleWord from "../../components/wordGuess/ScrambleWord";
import { FaDeleteLeft } from "react-icons/fa6";
import { IoIosCheckmarkCircle } from "react-icons/io";
import { MdShuffle } from "react-icons/md";
import useWordGuessGame from "../../hooks/useWordGuessGame";
import NextLevelModal from "./NextLevelModal";
import WordGuessHeader from "./WordGuessHeader";

const Game = () => {
  const {
    scrambledWord,
    handleCorrectAnswer,
    handleDeleteAnswer,
    enterWords,
    setEnterWords,
    isShuffleClick,
    setIsShuffleClick,
    gameWinModal,
    addSound,
    handleNextLevel,
    timeTaken,
    isCorrect,
    setTimeTaken,
    seconds,
    setSeconds,
  } = useWordGuessGame();

  return (
    <section className="  px-4 pb-8 md:px-8">
      <WordGuessHeader
        gameWinModal={gameWinModal}
        setTimeTaken={setTimeTaken}
        seconds={seconds}
        setSeconds={setSeconds}
        isCorrect={isCorrect}
      />
      <div className="py-10">
        <InputWordBox enterWords={enterWords} length={scrambledWord.length} />
      </div>
      <ScrambleWord
        enterWords={enterWords}
        setEnterWords={setEnterWords}
        scrambledWord={scrambledWord}
        addSound={addSound}
      />
      <div className="text-center bg-pure border-2 border-gray-200 rounded-3xl  shadow-[0px_7px_0px_-1px_#ff8c00]  mx-auto py-5 w-full  sm:w-[70%] mt-10 flex items-center flex-wrap justify-center gap-10 ">
        <button
          onClick={handleCorrectAnswer}
          disabled={enterWords.join("").length < scrambledWord.length}
          className={` ${
            enterWords.join("").length < scrambledWord.length
              ? "bg-gray-400 shadow-[0px_5px_0px_-1px_#414141]"
              : "bg-primary shadow-[0px_5px_0px_-1px_#b36200]"
          }  flex items-center  text-2xl rounded-full  font-semibold px-5 py-1 text-gray-900`}
        >
          <IoIosCheckmarkCircle className="mr-2" />
          Check
        </button>
        <button
          onClick={handleDeleteAnswer}
          className="bg-ternary flex     shadow-[0px_5px_0px_-1px_#1a8f41] text-gray-900 font-semibold text-2xl rounded-full px-5 py-1"
        >
          {" "}
          <FaDeleteLeft className="w-8 h-8 mr-4" />
          Reset
        </button>
        <button
          onClick={() => setIsShuffleClick(!isShuffleClick)}
          className="bg-secondary shadow-[0px_5px_0px_-1px_rgba(0,115,153,1)]  flex items-center  text-2xl rounded-full text-gray-900 font-semibold px-5 py-1"
        >
          <MdShuffle className="mr-2" />
          ShuffleWord
        </button>
      </div>

      {gameWinModal && (
        <NextLevelModal
          timeTaken={timeTaken}
          handleNextLevel={handleNextLevel}
        />
      )}
    </section>
  );
};

export default Game;
