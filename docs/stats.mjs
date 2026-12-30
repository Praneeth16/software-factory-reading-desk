export function wordCount(text) {
  return text.trim() ? text.trim().split(/\s+/u).length : 0;
}

export function summary(text) {
  const words = wordCount(text);
  return words + (words === 1 ? ' word' : ' words');
}
