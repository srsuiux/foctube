import { getSettings, updateSettings, onSettingsChanged } from '../core/storage/index.js';
import { applyTheme } from '../shared/theme.js';

const $ = (id) => document.getElementById(id);
const LISTS = ['preferred', 'blocked'];

function renderList(name, items) {
  const ul = $(`list-${name}`);
  ul.replaceChildren(...items.map((item) => {
    const li = document.createElement('li');
    li.append(item);
    const rm = document.createElement('button');
    rm.type = 'button';
    rm.textContent = '×';
    rm.setAttribute('aria-label', `Remove ${item}`);
    rm.dataset.list = name;
    rm.dataset.item = item;
    li.append(rm);
    return li;
  }));
}

function render(s) {
  applyTheme(s.theme);
  $('enabled').checked = s.enabled;
  $('hideShorts').checked = s.hideShorts;
  $('status').textContent = s.enabled ? 'On — your preferences are applied' : 'Off — YouTube is unchanged';
  document.body.classList.toggle('off', !s.enabled);
  for (const b of document.querySelectorAll('#modes button')) {
    b.setAttribute('aria-checked', String(b.dataset.mode === s.mode));
  }
  for (const b of document.querySelectorAll('#themes button')) {
    b.setAttribute('aria-checked', String(b.dataset.theme === s.theme));
  }
  for (const name of LISTS) renderList(name, s[name]);
}

$('enabled').addEventListener('change', (e) => updateSettings({ enabled: e.target.checked }));
$('modes').addEventListener('click', (e) => {
  const mode = e.target.dataset?.mode;
  if (mode) updateSettings({ mode });
});
$('themes').addEventListener('click', (e) => {
  const theme = e.target.dataset?.theme;
  if (theme) updateSettings({ theme });
});
$('hideShorts').addEventListener('change', (e) => updateSettings({ hideShorts: e.target.checked }));

for (const form of document.querySelectorAll('form.add')) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const input = form.querySelector('input');
    const value = input.value.trim().toLowerCase();
    input.value = '';
    if (!value) return;
    const name = form.dataset.list;
    const other = LISTS.find((l) => l !== name);
    const s = await getSettings();
    // A category can't be both preferred and blocked: adding moves it.
    await updateSettings({
      [name]: [...new Set([...s[name], value])],
      [other]: s[other].filter((x) => x !== value),
    });
  });
}

document.addEventListener('click', async (e) => {
  const { list, item } = e.target.dataset ?? {};
  if (!list || item === undefined) return;
  const s = await getSettings();
  updateSettings({ [list]: s[list].filter((x) => x !== item) });
});

// About: values come from the real manifest, never a duplicated string.
const manifest = chrome.runtime.getManifest();
$('aboutName').textContent = manifest.name;
$('aboutVersion').textContent = manifest.version;
$('aboutDesc').textContent = manifest.description;

getSettings().then(render);
onSettingsChanged(render);
