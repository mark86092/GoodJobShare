import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { queryCompanyEsgSalaryData } from 'actions/company';
import { companyEsgSalaryDataBoxSelectorByName } from 'selectors/companyAndJobTitle';
import { EsgYearStatistics } from 'utils/esgYearUtils';
import FetchBox from 'utils/fetchBox';

const useCompanyEsgSalaryDataBox = (
  companyName: string,
): FetchBox<EsgYearStatistics[] | null> => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(queryCompanyEsgSalaryData({ companyName }));
  }, [dispatch, companyName]);

  return useSelector(companyEsgSalaryDataBoxSelectorByName(companyName));
};

export default useCompanyEsgSalaryDataBox;
