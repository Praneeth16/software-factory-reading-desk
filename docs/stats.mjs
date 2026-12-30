export function wordCount(text) {
  return text.trim() ? text.trim().split(/\s+/u).length : 0;
}

export function summary(text) {
  const words = wordCount(text);
  const minutes = Math.ceil(words / 200);
  return `${words} ${words === 1 ? 'word' : 'words'} · ${minutes} min`;
}
