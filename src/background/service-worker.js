import { ensureDefaults } from '../core/storage/index.js';

chrome.runtime.onInstalled.addListener(() => {
  ensureDefaults();
});
