import { getSettings, onSettingsChanged } from '../core/storage/index.js';

const ATTR = 'data-foctube-hide-shorts';

// Hiding is pure CSS keyed on this attribute (see shorts.css), so it covers
// dynamically loaded feed items and SPA navigation without DOM observers.
// OFF (or Shorts shown) removes the attribute, leaving YouTube untouched.
function apply(settings) {
  const root = document.documentElement;
  if (settings.enabled && settings.hideShorts) root.setAttribute(ATTR, '');
  else root.removeAttribute(ATTR);
}

getSettings().then(apply);
onSettingsChanged(apply);
