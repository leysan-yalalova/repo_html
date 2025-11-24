function areYouPlayingBanjo(name) {
  let res = name.split("");
  let or = "ffftiiirr".split("");
  let rus = [];
  for (let i = 0; i < res.length; i++) {
    if (res[i] == or[i]) {
      rus.push(res[i]);
    }
  }
  return rus;
}
console.log(areYouPlayingBanjo("fffiiirrr"));
