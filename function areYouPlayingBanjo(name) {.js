function areYouPlayingBanjo(name) {
  let res = "";
  for (let i = 0; i < name.length; i++) {
    if (res.includes(name[i])) {
      res += "1";
      if (name[i] !== name[i + 1]) {
        res += "1";
      }
    } else if (!res.includes(name[i])) {
      res += name[i];
    }
  }
  return res.split("");
}
console.log(areYouPlayingBanjo("hfffiiirrr"));
