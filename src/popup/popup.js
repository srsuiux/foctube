import { getSettings, updateSettings, onSettingsChanged } from '../core/storage/index.js';
import { applyTheme } from '../shared/theme.js';

const $ = (id) => document.getElementById(id);

function render(s) {
  applyTheme(s.theme);
  $('enabled').checked = s.enabled;
  $('hideShorts').checked = s.hideShorts;
  $('status').textContent = s.enabled ? 'On — your preferences are applied' : 'Off — YouTube is unchanged';
  document.body.classList.toggle('off', !s.enabled);
  for (const b of document.querySelectorAll('#modes button')) {
    b.setAttribute('aria-checked', String(b.dataset.mode === s.mode));
  }
}

$('enabled').addEventListener('change', (e) => updateSettings({ enabled: e.target.checked }));
$('hideShorts').addEventListener('change', (e) => updateSettings({ hideShorts: e.target.checked }));
$('modes').addEventListener('click', (e) => {
  const mode = e.target.dataset?.mode;
  if (mode) updateSettings({ mode });
});

$('openSettings').addEventListener('click', () => chrome.runtime.openOptionsPage());

getSettings().then(render);
onSettingsChanged(render);
