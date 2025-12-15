import { useEffect, useState } from "react";
import { shuffleWord } from "../utils/shuffle";
import startSoundEff from "../assets/correct.mp3";
import addSoundEff from "../assets/add.mp3";
import wrongSoundEff from "../assets/wrongAnswer.mp3";
import correctSoundEff from "../assets/start.mp3";
import confetti from "canvas-confetti";
import toast from "react-simple-toasts";
import WORD_LIST from "../data/words.json";
import { useSound } from "./useSound";

export const useWordGuessGame = () => {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [currentWord, setCurrentWord] = useState("");
  const [scrambledWord, setScrambleWord] = useState<string>("");
  const [enterWords, setEnterWords] = useState<string[]>([]);
  const [isShuffleClick, setIsShuffleClick] = useState(true);
  const [gameWinModal, setGameWinModal] = useState<boolean>(false);
  const [timeTaken, setTimeTaken] = useState("00:00");
  const [isCorrect, setIsCorrect] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const startSound = useSound(startSoundEff, 1);
  const addSound = useSound(addSoundEff, 0.5);
  const wrongSound = useSound(wrongSoundEff, 1);
  const correctSound = useSound(correctSoundEff, 1);

  useEffect(() => {
    const currentLocalIndex = localStorage.getItem("currentLocalIndex");
    setCurrentIndex(Number(currentLocalIndex));
    setSeconds(0);
  }, []);

  let WORD;
  useEffect(() => {
    WORD = WORD_LIST[currentIndex].word || "";

    setCurrentWord(WORD);
    const wordScramble = shuffleWord(WORD);
    setScrambleWord(wordScramble);
  }, [isShuffleClick, currentIndex, gameWinModal]);

  const handleCorrectAnswer = () => {
    if (
      currentWord.toLocaleLowerCase() ===
      enterWords.join("").toLocaleLowerCase()
    ) {
      setGameWinModal(true);
      setIsCorrect(true);
      correctSound();
      handleParticleEffect();
      toast("Correct Word", { position: "top-center", theme: "success" });
    } else {
      wrongSound();
      toast("InCorrect Word", { position: "top-center", theme: "failure" });
      setEnterWords([]);
    }
  };
  // const len = enterWords.length;
  const handleNextLevel = () => {
    setCurrentIndex(currentIndex + 1);
    localStorage.setItem("currentLocalIndex", String(currentIndex + 1));
    setGameWinModal(false);

    startSound();
    setSeconds(0);
    setEnterWords([]);
    setIsCorrect(false);
  };
  const handleDeleteAnswer = () => {
    // const len = enterWords.length;

    // const filterLetter = enterWords.filter((l, i) => i != len - 1);

    // setEnterWords(filterLetter);
    setEnterWords([]);
  };
  const handleParticleEffect = () => {
    confetti({
      particleCount: 80,
      spread: 60,
      origin: { y: 0.6 },
    });
  };
  return {
    handleDeleteAnswer,
    handleCorrectAnswer,
    handleNextLevel,
    enterWords,
    setEnterWords,
    setScrambleWord,
    scrambledWord,
    setCurrentIndex,
    WORD,
    setIsShuffleClick,
    isShuffleClick,
    gameWinModal,
    setGameWinModal,
    currentIndex,
    timeTaken,
    setTimeTaken,
    isCorrect,
    addSound,
    seconds,
    setSeconds,
  };
};

export default useWordGuessGame;
