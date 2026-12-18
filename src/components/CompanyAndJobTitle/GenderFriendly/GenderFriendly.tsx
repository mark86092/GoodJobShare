import React from 'react';

import { Wrapper } from 'common/base';
import { generateTabURL } from 'constants/companyJobTitle';

import { usePageContext } from '../PageContextProvider';
import GenderFriendlySection, {
  FemaleManagerItem,
  GenderFriendlyData,
} from './GenderFriendlySection';
import GenderFriendlyHelmet from './Helmet';

type Props = {
  data: GenderFriendlyData;
  femaleManagerStatisticsItem: FemaleManagerItem | null;
  hasAspectScores: boolean;
};

const GenderFriendly: React.FC<Props> = ({
  data,
  femaleManagerStatisticsItem,
  hasAspectScores,
}) => {
  const { pageType, pageName, tabType } = usePageContext();
  const tabBase = generateTabURL({ pageType, pageName, tabType });
  return (
    <Wrapper size="l">
      <GenderFriendlyHelmet
        companyName={pageName}
        data={data}
        femaleManagerStatisticsItem={femaleManagerStatisticsItem}
      />
      <GenderFriendlySection
        data={data}
        femaleManagerStatisticsItem={femaleManagerStatisticsItem}
        hasAspectScores={hasAspectScores}
        menstrualLeaveLinkTo={`${tabBase}/menstrual-leave`}
      />
    </Wrapper>
  );
};

export default GenderFriendly;
