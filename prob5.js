function analyzeText(text) {
  if (typeof text !== "string") {
    return "Invalid";
  } else if (text.trim() === "") {
    return "Invalid";
  }

  const words = text.trim().split(" ");
  const totalChars = text.replace(/\s/g, "").length;
  let longWord = "";
  for (let word of words) {
    if (word.length > longWord.length) {
      longWord = word;
    }
  }

  return { longWord: longWord, Tokens: totalChars };
}

console.log(analyzeText("A quick brown fox"));
