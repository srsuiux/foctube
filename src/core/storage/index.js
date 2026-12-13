import { STORAGE_KEY, DEFAULT_SETTINGS } from '../../shared/constants.js';

// All persistence goes through chrome.storage.local. Nothing leaves the browser.

export async function getSettings() {
  const stored = (await chrome.storage.local.get(STORAGE_KEY))[STORAGE_KEY];
  return { ...DEFAULT_SETTINGS, ...stored };
}

export async function updateSettings(patch) {
  const next = { ...(await getSettings()), ...patch };
  await chrome.storage.local.set({ [STORAGE_KEY]: next });
  return next;
}

export async function ensureDefaults() {
  const stored = (await chrome.storage.local.get(STORAGE_KEY))[STORAGE_KEY];
  if (!stored) await chrome.storage.local.set({ [STORAGE_KEY]: { ...DEFAULT_SETTINGS } });
}

export function onSettingsChanged(callback) {
  chrome.storage.onChanged.addListener((changes, area) => {
    if (area === 'local' && changes[STORAGE_KEY]) {
      callback({ ...DEFAULT_SETTINGS, ...changes[STORAGE_KEY].newValue });
    }
  });
}
