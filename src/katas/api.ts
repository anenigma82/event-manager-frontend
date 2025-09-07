// src/katas/api.ts
type Ok<T> = { ok: true; data: T };
type Err = { ok: false; error: string };
export type ApiResult<T> = Ok<T> | Err;

export function fold<T, R>(res: ApiResult<T>, onOk: (d: T) => R, onErr: (e: string) => R): R {
  return res.ok ? onOk(res.data) : onErr(res.error);
}
