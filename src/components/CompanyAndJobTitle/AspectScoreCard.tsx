import React, { useEffect } from 'react';
import { shallowEqual, useDispatch, useSelector } from 'react-redux';

import { queryCompanyAspectStatistics } from 'actions/company';
import { generateShareWork } from 'common/ShareExpSection/shareLinkTo';
import {
  Aspect,
  aspectTranslation,
  generateAspectURL,
} from 'constants/companyJobTitle';
import {
  AspectRatingStatistics,
  AspectStatisticsData,
} from 'reducers/companyIndex';
import {
  companyAspectRatingStatisticsBoxSelector,
  companyAspectStatisticsBoxSelectorByName,
} from 'selectors/companyAndJobTitle';
import FetchBox, { getFetched, isFetched } from 'utils/fetchBox';

import { useCompanyName } from './PageContextProvider';
import ScoreCard from './ScoreCard';

const useQueryCompanyAspectStatistics = (companyName: string): void => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(queryCompanyAspectStatistics({ companyName }));
  }, [dispatch, companyName]);
};

export const useCompanyAspectStatisticsBox = (
  companyName: string,
): FetchBox<AspectStatisticsData | null> => {
  useQueryCompanyAspectStatistics(companyName);
  return useSelector(companyAspectStatisticsBoxSelectorByName(companyName));
};

// 指定面向中有分數的那些
export const scoredAspects = (
  data: AspectStatisticsData | null,
  aspects: Aspect[],
): AspectRatingStatistics[] =>
  (data ? data.companyAspectRatingStatistics : []).filter(
    stat => aspects.includes(stat.aspect) && stat.ratingCount > 0,
  );

// 還沒有結果時保留 box 狀態，呼叫端才分得出載入中與沒資料
export const useAspectsBox = (
  companyName: string,
  aspects: Aspect[],
): FetchBox<AspectRatingStatistics[]> => {
  const box = useCompanyAspectStatisticsBox(companyName);
  if (!isFetched(box)) return { status: box.status, error: box.error };
  return getFetched(scoredAspects(box.data, aspects));
};

// 只讀不抓，給 Helmet 用：爬蟲看到的內容取決於 SSR 的 fetchData
export const useAspectRatingStatisticsBox = (
  companyName: string,
  aspect: Aspect,
): FetchBox<AspectRatingStatistics | undefined> =>
  useSelector(
    companyAspectRatingStatisticsBoxSelector(companyName, aspect),
    shallowEqual,
  );

// 面向評分只存在於公司，因此本元件只在公司頁有意義：
// companyName 取自 PageContext，掛到職稱頁時 useCompanyName 會當場擋下
interface AspectScoreCardProps {
  aspect: Aspect;
  showEmptyState?: boolean;
}

const AspectScoreCard: React.FC<AspectScoreCardProps> = ({
  aspect,
  showEmptyState = false,
}) => {
  const companyName = useCompanyName();
  const path = generateAspectURL({ pageName: companyName, aspect });

  useQueryCompanyAspectStatistics(companyName);
  const box = useAspectRatingStatisticsBox(companyName, aspect);
  if (!isFetched(box)) return null;
  const { data } = box;
  if (!data && !showEmptyState) return null;

  const { averageRating, ratingCount } = data || {
    averageRating: 0,
    ratingCount: 0,
  };
  return (
    <ScoreCard
      title={aspectTranslation[aspect]}
      value={averageRating}
      maxValue={5}
      linkTo={path}
      dataCount={ratingCount}
      emptyShareLinkTo={
        showEmptyState ? generateShareWork({ companyName }) : undefined
      }
    />
  );
};

export default AspectScoreCard;
