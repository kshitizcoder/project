import { useEffect, useState } from "react";

type ScrambleWordProps = {
  scrambledWord: string;
  setEnterWords: React.Dispatch<React.SetStateAction<string[]>>;
  enterWords: string[];
  addSound: () => void;
};
const ScrambleWord = ({
  scrambledWord,
  setEnterWords,
  enterWords,
  addSound,
}: ScrambleWordProps) => {
  const [wordScr, setWordScr] = useState<string[]>([]);

  useEffect(() => {
    const word = scrambledWord.split("");
    setWordScr(word);
  }, [scrambledWord]);
  const handleEnterWord = (letter: string) => {
    if (enterWords.length <= scrambledWord.length) {
      setEnterWords([...enterWords, letter]);
      addSound();
    }
  };
  return (
    <div>
      <h3 className="text-2xl text-center font-bold text-gray-800">
        Scramble Word:
      </h3>

      <div className="flex justify-center items-center gap-3 mt-6 ">
        {wordScr.map((w, i) => (
          <div key={i}>
            <button
              onClick={() => handleEnterWord(w)}
              className="
            w-12 h-12 
            md:w-16 md:h-16
            flex items-center justify-center 
            uppercase 
            bg-ternary
            rounded-full 
            text-gray-900 
            font-bold 
            text-xl
            md:text-3xl
            
            shadow-[0px_7px_0px_-1px_#1a8f41]
            transition-all
            "
            >
              {w}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ScrambleWord;
