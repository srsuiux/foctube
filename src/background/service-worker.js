import { ensureDefaults } from '../core/storage/index.js';

// Clicking the toolbar icon opens the side panel (the whole FocTube UI).
function enablePanelOnActionClick() {
  chrome.sidePanel.setPanelBehavior({ openPanelOnActionClick: true });
}

chrome.runtime.onInstalled.addListener(() => {
  ensureDefaults();
  enablePanelOnActionClick();
});
chrome.runtime.onStartup.addListener(enablePanelOnActionClick);
