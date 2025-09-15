export default function reverseString(string) {
  let reversed = "";
  for (let i = string.length - 1; i > -1; i--) {
    reversed = reversed + string[i];
  }
  return reversed;
}
