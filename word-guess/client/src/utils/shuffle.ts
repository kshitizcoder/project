export const shuffleWord = (word: string) => {
  if (word.length <= 1) return word;
  // console.log(word);
  let scrambled = word;
  while (scrambled === word) {
    scrambled = word
      .split("")
      .sort(() => Math.random() - 0.5)
      .join("");
  }
  return scrambled;
};
