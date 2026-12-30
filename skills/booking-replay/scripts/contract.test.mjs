import test from 'node:test';
import { cases, replay } from './replay.mjs';
import { collect } from './example.mjs';

for (const name of cases) {
  test(name, { timeout: 3000 }, () => replay(name, collect));
}
