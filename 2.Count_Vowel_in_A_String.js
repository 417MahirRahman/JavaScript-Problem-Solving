function countVowel(str) {
  let Count = 0;
  for (let i = 0; i < str.length; i++) {
    if (
      str[i] === "a" ||
      str[i] === "e" ||
      str[i] === "i" ||
      str[i] === "o" ||
      str[i] === "u"
    ) {
      Count += 1;
    } else if (
      str[i] === "A" ||
      str[i] === "E" ||
      str[i] === "I" ||
      str[i] === "O" ||
      str[i] === "U"
    ) {
      Count += 1;
    }
  }

  return Count;

}

let str = "PROGRAMING";
let str2 = "Programing";
let result = countVowel(str)
let result2 = countVowel(str2)
console.log("result:",result, "\nresult2:",result2)