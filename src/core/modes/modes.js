// Focus modes layer extra "focus" categories over the user's saved preferences.
// They are read-only definitions: choosing a mode never edits saved preferences.
export const MODE_CATEGORIES = {
  normal: [],
  coding: ['programming', 'software development', 'computer science', 'focus music'],
  focus: ['ambient music', 'focus music'],
  learning: ['educational', 'technology', 'computer science', 'programming'],
};

export function focusCategoriesFor(mode, preferred = []) {
  const base = MODE_CATEGORIES[mode] ?? [];
  if (base.length === 0) return []; // Normal: no focus filtering
  return [...new Set([...base, ...preferred])];
}
