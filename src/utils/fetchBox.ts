import PropTypes from 'prop-types';

import { FetchStatus } from 'constants/fetchStatus';

interface FetchBox<T> {
  data?: T;
  status: FetchStatus;
  error?: unknown;
}

export default FetchBox;

// deprecated
export const fetchBoxPropType = PropTypes.shape({
  data: PropTypes.any,
  error: PropTypes.any,
  status: PropTypes.oneOf(Object.values(FetchStatus)),
});

interface FetchBoxWithError<T> extends FetchBox<T> {
  error: unknown;
  status: FetchStatus.ERROR;
}

export const isError = <T>(box: FetchBox<T>): box is FetchBoxWithError<T> =>
  box.status === FetchStatus.ERROR;

export const isUnfetched = <T>(box: FetchBox<T>): boolean =>
  box.status === FetchStatus.UNFETCHED;

interface FetchBoxWithData<T> extends FetchBox<T> {
  data: T;
  status: FetchStatus.FETCHED;
}

export const isFetched = <T>(box: FetchBox<T>): box is FetchBoxWithData<T> =>
  box.status === FetchStatus.FETCHED;

export const isFetching = <T>(box: FetchBox<T>): boolean =>
  box.status === FetchStatus.FETCHING;

// the FetchBox is always immutable

export const getUnfetched = <T>(): FetchBox<T> => {
  return { status: FetchStatus.UNFETCHED };
};

export const getError = <T>(error: unknown): FetchBoxWithError<T> => {
  return { status: FetchStatus.ERROR, error };
};

export const getFetched = <T>(data: T): FetchBoxWithData<T> => {
  return { status: FetchStatus.FETCHED, data };
};

export const toFetching = <T>(
  fetchBox: FetchBox<T> | undefined = undefined,
): FetchBox<T> => {
  const { data } = fetchBox || {};

  return { status: FetchStatus.FETCHING, data };
};

export const isSettled = <T>(box: FetchBox<T>): boolean =>
  isFetched(box) || isError(box);

// box 抓到後，再等 others 都有結果（成功或失敗）才放行，期間視為 FETCHING。
// others 失敗不會擋住 box，由讀它們的地方當成沒資料。
export const waitForSettled = <T>(
  box: FetchBox<T>,
  others: FetchBox<unknown>[],
): FetchBox<T> =>
  isFetched(box) && !others.every(isSettled) ? toFetching<T>() : box;
