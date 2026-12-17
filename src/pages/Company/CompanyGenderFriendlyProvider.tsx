import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import {
  queryCompanyEsgSalaryData,
  queryCompanyPolicyReviewStatistics,
  queryCompanyWorkExperiencesAspectStatistics,
  queryRatingStatistics,
} from 'actions/company';
import { paramsSelector } from 'common/routing/selectors';
import CompanyAndJobTitleWrapper from 'components/CompanyAndJobTitle/CompanyAndJobTitleWrapper';
import GenderFriendly from 'components/CompanyAndJobTitle/GenderFriendly';
import useFemaleManagerStatisticsItem from 'components/CompanyAndJobTitle/GenderFriendly/useFemaleManagerStatisticsItem';
import PageBoxRenderer from 'components/CompanyAndJobTitle/PageBoxRenderer';
import { toGenderFriendlyData } from 'components/CompanyAndJobTitle/policyReviewStatistics';
import { PageType, TabType } from 'constants/companyJobTitle';
import {
  companyEsgSalaryDataBoxSelectorByName,
  companyWorkExperiencesAspectStatisticsBoxSelectorByName,
} from 'selectors/companyAndJobTitle';
import { ServerSideRender } from 'types/serverSideRender';
import { waitForSettled } from 'utils/fetchBox';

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
    dispatch(queryCompanyWorkExperiencesAspectStatistics({ companyName }));
  }, [dispatch, companyName]);

  useEffect(() => {
    dispatch(queryCompanyEsgSalaryData({ companyName }));
  }, [dispatch, companyName]);

  useEffect(() => {
    dispatch(queryRatingStatistics(companyName));
  }, [dispatch, companyName]);

  const femaleManagerStatisticsItem = useFemaleManagerStatisticsItem(
    companyName,
  );

  const statisticsBox = useCompanyPolicyReviewStatisticsBox(companyName);
  const aspectStatisticsBox = useSelector(
    companyWorkExperiencesAspectStatisticsBoxSelectorByName(companyName),
  );
  const esgSalaryDataBox = useSelector(
    companyEsgSalaryDataBoxSelectorByName(companyName),
  );
  // GenderFriendly 判斷「無資料」也看性別友善度評分與女性主管比例，
  // 等它們有結果再渲染，載入中才不會被當成無資料
  const pageBox = waitForSettled(statisticsBox, [
    aspectStatisticsBox,
    esgSalaryDataBox,
  ]);

  return (
    <CompanyAndJobTitleWrapper
      pageType={PageType.COMPANY}
      pageName={companyName}
      tabType={TabType.GENDER_FRIENDLY}
    >
      <PageBoxRenderer
        pageType={PageType.COMPANY}
        pageName={companyName}
        tabType={TabType.GENDER_FRIENDLY}
        box={pageBox}
        render={({ policyReviewStatistics }): React.ReactNode => (
          <GenderFriendly
            data={toGenderFriendlyData(policyReviewStatistics)}
            femaleManagerStatisticsItem={femaleManagerStatisticsItem}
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
    dispatch(queryCompanyWorkExperiencesAspectStatistics({ companyName })),
    dispatch(queryCompanyEsgSalaryData({ companyName })),
    dispatch(queryRatingStatistics(companyName)),
    dispatch(queryCompanyPolicyReviewStatistics(companyName)),
  ]);
};

export default CompanyGenderFriendlyProvider;
