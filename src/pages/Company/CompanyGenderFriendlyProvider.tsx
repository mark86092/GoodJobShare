import React, { useEffect } from 'react';
import { useDispatch } from 'react-redux';

import {
  queryCompanyAspectStatistics,
  queryCompanyEsgSalaryData,
  queryCompanyPolicyReviewStatistics,
  queryRatingStatistics,
} from 'actions/company';
import { paramsSelector } from 'common/routing/selectors';
import { scoredAspects } from 'components/CompanyAndJobTitle/AspectScoreCard';
import CompanyAndJobTitleWrapper from 'components/CompanyAndJobTitle/CompanyAndJobTitleWrapper';
import GenderFriendly from 'components/CompanyAndJobTitle/GenderFriendly';
import useFemaleManagerStatisticsItem from 'components/CompanyAndJobTitle/GenderFriendly/useFemaleManagerStatisticsItem';
import PageBoxesRenderer from 'components/CompanyAndJobTitle/PageBoxesRenderer';
import { toGenderFriendlyData } from 'components/CompanyAndJobTitle/policyReviewStatistics';
import useCompanyAspectStatisticsBox from 'components/CompanyAndJobTitle/useCompanyAspectStatisticsBox';
import useCompanyEsgSalaryDataBox from 'components/CompanyAndJobTitle/useCompanyEsgSalaryDataBox';
import { Aspect, PageType, TabType } from 'constants/companyJobTitle';
import { ServerSideRender } from 'types/serverSideRender';

import useCompanyNameParam, {
  companyNameSelector,
} from './useCompanyNameParam';
import useCompanyPolicyReviewStatisticsBox from './useCompanyPolicyReviewStatisticsBox';

type Params = { companyName: string };

const CompanyGenderFriendlyProvider: React.FC &
  ServerSideRender<Params> = () => {
  const dispatch = useDispatch();
  const companyName = useCompanyNameParam();

  useEffect(() => {
    dispatch(queryRatingStatistics(companyName));
  }, [dispatch, companyName]);

  const femaleManagerStatisticsItem = useFemaleManagerStatisticsItem(
    companyName,
  );

  const statisticsBox = useCompanyPolicyReviewStatisticsBox(companyName);
  const aspectStatisticsBox = useCompanyAspectStatisticsBox(companyName);
  const esgSalaryDataBox = useCompanyEsgSalaryDataBox(companyName);

  return (
    <CompanyAndJobTitleWrapper
      pageType={PageType.COMPANY}
      pageName={companyName}
      tabType={TabType.GENDER_FRIENDLY}
    >
      <PageBoxesRenderer
        pageType={PageType.COMPANY}
        pageName={companyName}
        tabType={TabType.GENDER_FRIENDLY}
        // GenderFriendly 判斷「無資料」也看性別友善度評分與女性主管比例，
        // 一起等，載入中才不會被當成無資料
        boxes={[statisticsBox, aspectStatisticsBox, esgSalaryDataBox]}
        render={([
          { policyReviewStatistics },
          aspectStatistics,
        ]): React.ReactNode => (
          <GenderFriendly
            data={toGenderFriendlyData(policyReviewStatistics)}
            femaleManagerStatisticsItem={femaleManagerStatisticsItem}
            hasAspectScores={
              scoredAspects(aspectStatistics, [Aspect.GENDER]).length > 0
            }
          />
        )}
      />
    </CompanyAndJobTitleWrapper>
  );
};

CompanyGenderFriendlyProvider.fetchData = async ({
  store: { dispatch },
  ...props
}): Promise<unknown> => {
  const params = paramsSelector<Params>(props);
  const companyName = companyNameSelector(params);
  return Promise.all([
    dispatch(queryCompanyAspectStatistics({ companyName })),
    dispatch(queryCompanyEsgSalaryData({ companyName })),
    dispatch(queryRatingStatistics(companyName)),
    dispatch(queryCompanyPolicyReviewStatistics(companyName)),
  ]);
};

export default CompanyGenderFriendlyProvider;
