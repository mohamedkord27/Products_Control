/**
 *
 * @param {string} txt - The input text to be sliced.
 * @param {number} [max=80] - The maximum number of characters to keep. Defaults to 80.
 * @returns {string} The truncated text if it exceeds the maximum length, otherwise the original text.
 */
export function txtSlicer(txt: string, max: number = 80) {
  if (txt.length >= max) {
    return `${txt.slice(0, max)}`;
  } else {
    return txt;
  }
}
