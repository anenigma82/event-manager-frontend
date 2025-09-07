import { toTitle } from './narrowing';
import { test, expect } from 'vitest';

test('toTitle', () => {
  expect(toTitle('hello')).toBe('Hello');
  expect(toTitle('')).toBe('');
  expect(toTitle(null as unknown as string)).toBe('');
});
