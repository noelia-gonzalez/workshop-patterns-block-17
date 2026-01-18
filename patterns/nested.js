/**
 * @param {number} rows
 * @param {number} cols
 * @returns {string[][]} an array containing `rows` arrays of `cols` elements each.
 * Each element is the string "-".
 * @returns `null` if either argument is not a number
 * @returns `[]` if either argument is 0 or negative
 */
export function makeBoard(rows, cols) {
  if (typeof rows !== "number" || typeof cols !== "number") return null;
  if (rows <= 0 || cols <= 0) return [];

  const board = [];
  for (let i = 0; i < rows; i++) {
    const row = [];
    for (let a = 0; a < cols; a++) {
      row.push("-");
    }
    board.push(row);
  }
  return board;
}

/**
 * A 'triangle' is 2D array where each inner array has one more element than the previous.
 *
 * For example, this is a 2x2 triangle:
 * [
 *   ["-"],
 *   ["-", "-"]
 * ]
 *
 * @param {*} size - the number of rows in the triangle
 * @returns {string[][]} a triangle with `side` rows
 * @returns `null` if `size` is not a number
 * @returns `[]` if `size` is 0 or negative
 */
export function makeTriangle(size) {
  // TODO
  const triangle = [];

  if (Number.isNaN(size) || typeof size !== "number") {
    return null;
  }
  if (size <= 0) {
    return [];
  }
  for (let i = 0; i < size; i++) {
    const row = [];
    for (let a = 0; a < i + 1; a++) {
      row.push("-");
    }
    triangle.push(row);
  }
  return triangle;
}

/**
 * @param {string[]} words
 * @param {string} letter - a single character
 * @returns {number}  the number of times `letter` appears in all the words
 * @returns `0` if `letter is not a string
 */
export function countLetter(words, letter) {
  // TODO
  let count = 0;
  if (words.length === 0) {
    return 0;
  } else if (typeof letter !== "string") {
    return 0;
  }
  for (let i = 0; i < words.length; i++) {
    let currentWord = words[i];
    for (let a = 0; a < currentWord.length; a++) {
      let currenLetter = currentWord[a];
      if (currenLetter === letter) {
        count++;
      }
    }
  }
  return count;
}
