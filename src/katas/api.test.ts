// src/katas/api.test.ts
import { type ApiResult, fold } from './api';
test('fold', () => {
  const r1: ApiResult<number> = { ok: true, data: 42 };
  const r2: ApiResult<number> = { ok: false, error: 'nope' };
  expect(
    fold(
      r1,
      (n) => n + 1,
      () => -1,
    ),
  ).toBe(43);
  expect(
    fold(
      r2,
      () => 0,
      (e) => (e === 'nope' ? -1 : 0),
    ),
  ).toBe(-1);
});
