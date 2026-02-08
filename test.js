function analyzeText(text) {

  if (typeof text !== "string") {
    return "Invalid";
  }
  if (text.trim() === "") {
  const words = text.split(" ");
  }

  let longestWord = "";

  for (let word of words) {
  if (word.length > longestWord.length) {
    longestWord = word;
  }
}

return { longWords: longestWord, Tokens: words.length };
}
