import { test } from 'node:test';
import assert from 'node:assert/strict';
import { decide, matchCategories, termsFor } from '../src/core/filter/engine.js';
import { focusCategoriesFor } from '../src/core/modes/modes.js';

const base = { enabled: true, mode: 'normal', preferred: [], blocked: [] };
const item = (title, extra = {}) => ({ title, channel: '', snippet: '', ...extra });

test('OFF always shows', () => {
  const s = { ...base, enabled: false, blocked: ['comedy'] };
  assert.equal(decide(item('Funniest pranks ever'), s).action, 'show');
});

test('blocked category hides matching items', () => {
  const s = { ...base, blocked: ['comedy', 'crime'] };
  assert.equal(decide(item('Stand-up comedy special'), s).action, 'hide');
  assert.equal(decide(item('True crime: the cold case'), s).action, 'hide');
  assert.equal(decide(item('Learn Rust in one hour'), s).action, 'show');
});

test('custom literal terms work and are case-insensitive', () => {
  const s = { ...base, blocked: ['Minecraft'] };
  assert.equal(decide(item('MINECRAFT speedrun'), s).action, 'hide');
});

test('aliases resolve to built-in categories', () => {
  assert.ok(termsFor('coding').includes('javascript'));
  assert.deepEqual(termsFor('  '), []);
});

test('whole-word matching avoids false positives', () => {
  assert.deepEqual(matchCategories(item('Saddle up for a ride'), ['sad']), []);
  assert.deepEqual(matchCategories(item('Sad songs playlist'), ['sad']), ['sad']);
});

test('matches on channel and snippet, not just title', () => {
  const s = { ...base, blocked: ['crime'] };
  assert.equal(decide(item('Episode 4', { channel: 'True Crime Daily' }), s).action, 'hide');
  assert.equal(decide(item('Episode 4', { snippet: 'a murder mystery' }), s).action, 'hide');
});

test('Normal mode hides nothing extra; preferred has no effect', () => {
  const s = { ...base, preferred: ['programming'] };
  assert.equal(decide(item('Cooking pasta'), s).action, 'show');
});

test('Coding mode hides non-matching and keeps matching', () => {
  const s = { ...base, mode: 'coding' };
  assert.equal(decide(item('Cooking pasta'), s).action, 'hide');
  assert.equal(decide(item('TypeScript tutorial'), s).action, 'show');
  assert.equal(decide(item('Deep focus music for coding'), s).action, 'show');
});

test('Focus mode keeps ambient/instrumental music', () => {
  const s = { ...base, mode: 'focus' };
  assert.equal(decide(item('4 hours ambient focus music'), s).action, 'show');
  assert.equal(decide(item('Celebrity news'), s).action, 'hide');
});

test('preferred categories extend the active mode', () => {
  const s = { ...base, mode: 'focus', preferred: ['guitar'] };
  assert.equal(decide(item('Guitar lesson'), s).action, 'show');
});

test('blocked wins over mode and preferred', () => {
  const s = { ...base, mode: 'coding', preferred: ['programming'], blocked: ['crime'] };
  assert.equal(decide(item('Python for true crime analysis'), s).action, 'hide');
});

test('items with no text are left alone', () => {
  const s = { ...base, mode: 'coding', blocked: ['comedy'] };
  assert.equal(decide(item(''), s).action, 'show');
});

test('modes never mutate preferences', () => {
  const preferred = ['guitar'];
  focusCategoriesFor('coding', preferred);
  assert.deepEqual(preferred, ['guitar']);
  assert.deepEqual(focusCategoriesFor('normal', preferred), []);
});
