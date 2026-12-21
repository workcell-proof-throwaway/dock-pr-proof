import test from 'node:test';
import assert from 'node:assert';
import { sum } from '../lib/sum.js';

test('sum(2, 3) is 5', () => assert.strictEqual(sum(2, 3), 5));
