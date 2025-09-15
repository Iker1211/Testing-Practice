import capitalize from "./js/capitalize.js";
import reverseString from "./js/reverseString.js";
import { calculator } from "./js/calculator.js";
import caesarCipher from "./js/caesarCipher.js";
import analyzeArray from "./js/analyzeArray.js";

test("returns a string with the first character capitalized", () => {
  expect(capitalize("hello")).toBe("Hello");
});

test("returns a string reversed", () => {
  expect(reverseString("hello")).toBe("olleh");
});

test("returns the result of the 4 basic operations", () => {
  expect(calculator.add(1, 2)).toBe(3);
  expect(calculator.substract(1, 2)).toBe(-1);
  expect(calculator.divide(1, 2)).toBe(0.5);
  expect(calculator.multiply(1, 2)).toBe(2);
});

test("returns a string with each character shifted by the factor", () => {
  expect(caesarCipher("hello", 1)).toBe("ifmmp");
});

test("returns an object with the properties of an array", () => {
    expect(analyzeArray([1, 2, 3]).average).toBe(2);
    expect(analyzeArray([1, 2, 3]).min).toBe(1);
    expect(analyzeArray([1, 2, 3]).max).toBe(3);
    expect(analyzeArray([1, 2, 3]).length).toBe(3);
})