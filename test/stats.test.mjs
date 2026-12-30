import { test } from 'node:test';
import assert from 'node:assert/strict';
import { wordCount, summary } from '../docs/stats.mjs';

test('ignores blank text', () => assert.equal(wordCount('  \n'), 0));
test('handles mixed spacing', () => assert.equal(wordCount('  one\ttwo\nthree '), 3));
test('keeps the word count visible', () => assert.match(summary('one two'), /2 words/));
