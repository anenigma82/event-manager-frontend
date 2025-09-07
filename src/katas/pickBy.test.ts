import { pickBy } from './pickBy';
import { test, expect } from 'vitest';

test('pickBy', () => {
  const user = { id: 1, email: 'a@b.com', name: 'slim' };
  const slim = pickBy(user, ['id', 'email', 'name'] as const);
  expect(slim).toEqual({ id: 1, email: 'a@b.com', name: 'slim' });
});
