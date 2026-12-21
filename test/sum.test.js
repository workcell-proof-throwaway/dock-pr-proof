import test from 'node:test';
import assert from 'node:assert/strict';
import { sum } from '../lib/sum.js';

test('sum adds', () => assert.equal(sum(2, 3), 5));
