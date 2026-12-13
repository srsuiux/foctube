import { decide } from '../core/filter/engine.js';

// YouTube renders feed cards in a few shapes; match the outer card only.
const ITEM_SELECTOR = [
  'ytd-rich-item-renderer',
  'ytd-video-renderer',
  'ytd-compact-video-renderer',
  'ytd-grid-video-renderer',
  'yt-lockup-view-model',
].join(',');
const NESTED_OUTER = 'ytd-rich-item-renderer,ytd-video-renderer,ytd-compact-video-renderer,ytd-grid-video-renderer';
const MARK = 'data-foctube';

const text = (el, sel) => el.querySelector(sel)?.textContent.trim() ?? '';

export function extractSignals(item) {
  return {
    title:
      text(item, '#video-title, .yt-lockup-metadata-view-model__title, h3 a, h3') ||
      item.querySelector('a[title]')?.getAttribute('title') || '',
    channel: text(item, 'ytd-channel-name, #channel-name, .yt-content-metadata-view-model__metadata-text'),
    snippet: text(item, '.metadata-snippet-text, #description-text'),
  };
}

function* cards(root) {
  for (const el of root.querySelectorAll(ITEM_SELECTOR)) {
    // yt-lockup-view-model nested inside an outer card is the same card.
    if (el.localName === 'yt-lockup-view-model' && el.parentElement?.closest(NESTED_OUTER)) continue;
    yield el;
  }
}

/** Applies engine decisions to feed cards, kept current as YouTube loads more. */
export function createFeedFilter(getSettings) {
  const seen = new WeakMap(); // card -> last evaluated signature
  let timer = null;
  let observer = null;

  function evaluate(el, settings) {
    const s = extractSignals(el);
    const sig = `${s.title}|${s.channel}|${s.snippet}`;
    if (seen.get(el) === sig) return; // YouTube recycles cards; re-evaluate only on change
    seen.set(el, sig);
    const { action } = decide(s, settings);
    if (action === 'show') el.removeAttribute(MARK);
    else el.setAttribute(MARK, action);
  }

  function run() {
    timer = null;
    const settings = getSettings();
    if (!settings.enabled) return clear();
    for (const el of cards(document)) evaluate(el, settings);
  }

  function schedule() {
    if (timer === null) timer = setTimeout(run, 150);
  }

  function clear() {
    for (const el of document.querySelectorAll(`[${MARK}]`)) el.removeAttribute(MARK);
  }

  return {
    start() {
      observer = new MutationObserver(schedule);
      observer.observe(document.documentElement, { childList: true, subtree: true });
      document.addEventListener('yt-navigate-finish', schedule);
      schedule();
    },
    // Settings changed: forget cached verdicts and re-run.
    refresh() {
      clear();
      for (const el of document.querySelectorAll(ITEM_SELECTOR)) seen.delete(el);
      schedule();
    },
  };
}
