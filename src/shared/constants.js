export const STORAGE_KEY = 'foctube:settings';

export const MODES = ['normal', 'coding', 'focus', 'learning'];
export const THEMES = ['light', 'dark', 'system'];

export const DEFAULT_SETTINGS = Object.freeze({
  enabled: true,
  hideShorts: false,
  mode: 'normal',
  theme: 'system',
  preferred: [],
  blocked: [],
});
