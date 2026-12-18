import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { queryCompanyAspectStatistics } from 'actions/company';
import { AspectStatisticsData } from 'reducers/companyIndex';
import { companyAspectStatisticsBoxSelectorByName } from 'selectors/companyAndJobTitle';
import FetchBox from 'utils/fetchBox';

const useCompanyAspectStatisticsBox = (
  companyName: string,
): FetchBox<AspectStatisticsData | null> => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(queryCompanyAspectStatistics({ companyName }));
  }, [dispatch, companyName]);

  return useSelector(companyAspectStatisticsBoxSelectorByName(companyName));
};

export default useCompanyAspectStatisticsBox;
