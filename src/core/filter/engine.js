import { CATEGORIES } from './categories.js';
import { focusCategoriesFor } from '../modes/modes.js';

// Pure functions: no DOM, no chrome.* APIs. Everything runs locally.

const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const reCache = new Map();

function termRegex(term) {
  let re = reCache.get(term);
  if (!re) {
    const stem = term.endsWith('*');
    const body = escapeRe(stem ? term.slice(0, -1) : term);
    re = new RegExp(`(?<![a-z0-9])${body}${stem ? '' : '(?![a-z0-9])'}`, 'i');
    reCache.set(term, re);
  }
  return re;
}

// Known category name/alias -> its keyword list; anything else is a literal term.
export function termsFor(name) {
  const key = String(name).trim().toLowerCase();
  if (!key) return [];
  for (const [cat, def] of Object.entries(CATEGORIES)) {
    if (cat === key || def.aliases.includes(key)) return def.terms;
  }
  return [key];
}

// Which of the given category names match any signal (title, channel, snippet).
export function matchCategories(signals, names) {
  const text = [signals.title, signals.channel, signals.snippet]
    .filter(Boolean)
    .join(' \n ')
    .toLowerCase();
  if (!text) return [];
  return names.filter((name) => termsFor(name).some((t) => termRegex(t).test(text)));
}

/**
 * Decide what to do with one feed item.
 * @returns {{action: 'show'|'hide'|'dim', matched: string[]}}
 *  - OFF: always show.
 *  - Blocked category match: hide (blocked wins over everything else).
 *  - Non-Normal mode: items outside the mode + preferred categories are dimmed.
 *  - Normal mode: only blocked categories apply.
 */
export function decide(signals, settings) {
  if (!settings.enabled) return { action: 'show', matched: [] };

  const hasText = Boolean(signals.title || signals.channel || signals.snippet);
  if (!hasText) return { action: 'show', matched: [] }; // nothing to judge, don't guess

  const blocked = matchCategories(signals, settings.blocked);
  if (blocked.length) return { action: 'hide', matched: blocked };

  const focus = focusCategoriesFor(settings.mode, settings.preferred);
  if (focus.length) {
    const matched = matchCategories(signals, focus);
    return { action: matched.length ? 'show' : 'dim', matched };
  }
  return { action: 'show', matched: [] };
}
