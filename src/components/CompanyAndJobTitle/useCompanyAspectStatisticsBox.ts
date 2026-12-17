import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { queryCompanyWorkExperiencesAspectStatistics } from 'actions/company';
import { AspectStatisticsDataInIndex } from 'reducers/companyIndex';
import { companyWorkExperiencesAspectStatisticsBoxSelectorByName } from 'selectors/companyAndJobTitle';
import FetchBox from 'utils/fetchBox';

const useCompanyAspectStatisticsBox = (
  companyName: string,
): FetchBox<AspectStatisticsDataInIndex | null> => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(queryCompanyWorkExperiencesAspectStatistics({ companyName }));
  }, [dispatch, companyName]);

  return useSelector(
    companyWorkExperiencesAspectStatisticsBoxSelectorByName(companyName),
  );
};

export default useCompanyAspectStatisticsBox;
