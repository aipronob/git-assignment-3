
const right = 67;
const wrong = 23;
const blank = 10;



function finalScore ({right, wrong, blank}) {

  if (typeof right !== "number" || typeof wrong !== "number" || typeof blank !== "number") {
    return "Invalid";
  }
  if (right + wrong + blank !== 100) {
    return "Invalid";
  }
  else {
    const score = right - (wrong * 0.5) - (blank * 1 * 0);
    return Math.round(score);
  }
}
  console.log(finalScore(right, wrong, blank));

