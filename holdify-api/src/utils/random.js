/**
 * pickRandomItems(array, n)
 * Returns n unique random items from array (shuffles a copy).
 * If n >= array.length the whole shuffled array is returned.
 */
export function pickRandomItems(array, n) {
  const arr = array.slice();
  // Fisher-Yates shuffle
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr.slice(0, Math.min(n, arr.length));
}