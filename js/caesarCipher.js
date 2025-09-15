const alphabet = [
  "a",
  "b",
  "c",
  "d",
  "e",
  "f",
  "g",
  "h",
  "i",
  "j",
  "k",
  "l",
  "m",
  "n",
  "o",
  "p",
  "q",
  "r",
  "s",
  "t",
  "u",
  "v",
  "w",
  "x",
  "y",
  "z",
];

export default function caesarCipher(string, factor) {
  let ciphered = "";
  string.split("").forEach((char) => {
    if (char === char.toUpperCase()) {
      let index = alphabet.indexOf(char);
      if (index === -1) {
        ciphered += char; // Si no es letra, lo deja igual
      } else {
        let newIndex = (index + factor) % alphabet.length;
        ciphered += alphabet[newIndex].toUpperCase();
      }
    } else {
      let index = alphabet.indexOf(char);
      if (index === -1) {
        ciphered += char; // Si no es letra, lo deja igual
      } else {
        let newIndex = (index + factor) % alphabet.length;
        ciphered += alphabet[newIndex];
      }
    }
  });

  return ciphered;
}
