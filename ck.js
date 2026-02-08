function analyzeText(str) {
  if (typeof str !== "string") return "Invalid";
  if (str.trim() === "") return "Invalid";

  const words = str.trim().split(" ");

  let longestWord = "";

  for (let word of words) {
    if (word.length > longestWord.length) {
      longestWord = word;
    }
  }

  const totalChars = str.replace(/\s/g, "").length;

  return {
    longwords: longestWord,
    token: totalChars
  };
}

const text = " I want to be a programmer in 2026";
console.log(analyzeText(text));
