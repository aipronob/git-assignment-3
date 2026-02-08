
const gonoVotes = ["ha", "na", "ha", "na", "ha"];

function gonoVote(gonoVotes) {
  if (!Array.isArray(gonoVotes)) {
      return "Invalid";
  } else if (!gonoVotes.every(vote => typeof vote === "string")) {
      return "Invalid";
  }

  let ha = 0;
  let na = 0;

  for (let vote of gonoVotes) {
      if (vote === "ha") {
          ha++;
      } else if (vote === "na") {
          na++;
      }

}

if (ha > na) {
    return true;
} else if (na > ha) {
    return false;
} else {
    return "equal";
}
}


console.log(gonoVote(gonoVotes));