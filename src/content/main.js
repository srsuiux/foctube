import { getSettings, onSettingsChanged } from '../core/storage/index.js';
import { createFeedFilter } from './feed.js';

const SHORTS_ATTR = 'data-foctube-hide-shorts';
let current = null;

// Shorts hiding is pure CSS keyed on this attribute (see shorts.css), so it covers
// dynamically loaded items and SPA navigation without DOM observers.
// OFF (or Shorts shown) removes the attribute, leaving YouTube untouched.
function applyShorts(settings) {
  const root = document.documentElement;
  if (settings.enabled && settings.hideShorts) root.setAttribute(SHORTS_ATTR, '');
  else root.removeAttribute(SHORTS_ATTR);
}

const feed = createFeedFilter(() => current);

getSettings().then((settings) => {
  current = settings;
  applyShorts(settings);
  feed.start();
});

onSettingsChanged((settings) => {
  current = settings;
  applyShorts(settings);
  feed.refresh();
});
