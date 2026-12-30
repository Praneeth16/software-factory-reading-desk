import { test } from 'node:test';
import assert from 'node:assert/strict';
import { wordCount, summary } from '../docs/stats.mjs';

test('ignores blank text', () => assert.equal(wordCount('  \n'), 0));
test('handles mixed spacing', () => assert.equal(wordCount('  one\ttwo\nthree '), 3));
test('keeps the word count visible', () => assert.match(summary('one two'), /2 words/));

test('shows reading time beside the word count', () => {
  assert.equal(summary(''), '0 words · 0 min');
  assert.equal(summary('one'), '1 word · 1 min');
  assert.equal(summary('one two'), '2 words · 1 min');
});

test('rounds reading time up at 200 words per minute', () => {
  assert.equal(summary('word '.repeat(200)), '200 words · 1 min');
  assert.equal(summary('word '.repeat(201)), '201 words · 2 min');
  assert.equal(summary('word '.repeat(400)), '400 words · 2 min');
});
