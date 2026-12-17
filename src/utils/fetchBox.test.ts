import {
  getError,
  getFetched,
  getUnfetched,
  isFetching,
  toFetching,
  waitForSettled,
} from './fetchBox';

describe('waitForSettled', () => {
  const box = getFetched({ name: 'a' });

  it('others 都成功時放行 box', () => {
    expect(waitForSettled(box, [getFetched(1), getFetched(null)])).toBe(box);
  });

  it('others 失敗也算有結果，放行 box', () => {
    expect(waitForSettled(box, [getError(new Error('x'))])).toBe(box);
  });

  it('others 還沒抓或抓取中時視為 FETCHING 且沒有 data', () => {
    for (const other of [getUnfetched(), toFetching()]) {
      const result = waitForSettled(box, [getFetched(1), other]);
      expect(isFetching(result)).toBe(true);
      expect(result.data).toBeUndefined();
    }
  });

  it('box 本身還沒抓到或失敗時原樣回傳', () => {
    const fetching = toFetching<{ name: string }>();
    const error = getError<{ name: string }>(new Error('x'));
    expect(waitForSettled(fetching, [getUnfetched()])).toBe(fetching);
    expect(waitForSettled(error, [getUnfetched()])).toBe(error);
  });
});
