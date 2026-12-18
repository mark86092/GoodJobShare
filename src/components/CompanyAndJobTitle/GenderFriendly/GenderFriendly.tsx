import React from 'react';

import { ESGSalaryData } from 'apis/queryCompanyEsgSalaryData';
import { Heading, Section, Wrapper } from 'common/base';
import NotFoundStatus from 'common/routing/NotFound';
import { Aspect, generateTabURL } from 'constants/companyJobTitle';

import menstrualLeaveIcon from '../menstrualLeaveIcon.svg';
import { isLeaveSectionEmpty, LeaveSection } from '../policyTypes';
import styles from './GenderFriendly.module.css';
import AspectScoreCard from '../AspectScoreCard';
import {
  MENSTRUAL_LEAVE_AVAILABILITY_BULLET_BY_LABEL,
  MENSTRUAL_LEAVE_COMPLIANCE_BULLET_BY_LABEL,
} from '../constants';
import EmptyView from '../EmptyView';
import { useCompanyName, usePageContext } from '../PageContextProvider';
import PolicySection from '../PolicySection';
import GenderFriendlyHelmet from './Helmet';
import { EsgItemBlock } from '../SalaryWorkTime/EsgBlock/EsgBlock';
import { EsgIndicator } from '../SalaryWorkTime/EsgBlock/esgIndicator';

export type GenderFriendlyData = {
  menstrualLeave: LeaveSection;
};

export type FemaleManagerItem = ESGSalaryData['femaleManagerStatistics'][number];

type GenderFriendlyProps = {
  data: GenderFriendlyData;
  femaleManagerStatisticsItem: FemaleManagerItem | null;
  hasAspectScores: boolean;
};

const GenderFriendly: React.FC<GenderFriendlyProps> = ({
  data,
  femaleManagerStatisticsItem,
  hasAspectScores,
}) => {
  const { pageType, tabType } = usePageContext();
  const companyName = useCompanyName();
  const tabBase = generateTabURL({ pageType, pageName: companyName, tabType });
  const hasScoreRow = hasAspectScores || femaleManagerStatisticsItem !== null;
  const isEmpty = !hasScoreRow && isLeaveSectionEmpty(data.menstrualLeave);

  return (
    <Wrapper size="l">
      <GenderFriendlyHelmet
        companyName={companyName}
        data={data}
        femaleManagerStatisticsItem={femaleManagerStatisticsItem}
      />
      {isEmpty ? (
        <NotFoundStatus>
          <EmptyView pageName={companyName} tabType={tabType} />
        </NotFoundStatus>
      ) : (
        <Section Tag="main" paddingBottom>
          {hasScoreRow && (
            <div className={styles.section}>
              <Heading className={styles.sectionTitle} Tag="h2">
                性別友善
              </Heading>
              <div className={styles.scoreRow}>
                <AspectScoreCard aspect={Aspect.GENDER} showEmptyState />
                {femaleManagerStatisticsItem && (
                  <EsgItemBlock
                    className={styles.femaleManagerCard}
                    title={EsgIndicator.FEMALE_MANAGER_PERCENTAGE}
                    year={femaleManagerStatisticsItem.year}
                    value={femaleManagerStatisticsItem.percentage * 100}
                    unit="%"
                  />
                )}
              </div>
            </div>
          )}
          <PolicySection
            className={styles.section}
            title="生理假"
            icon={menstrualLeaveIcon}
            availabilityTitle="是否請得到生理假"
            availabilityBulletByLabel={
              MENSTRUAL_LEAVE_AVAILABILITY_BULLET_BY_LABEL
            }
            complianceTitle="生理假法規符合度"
            complianceBulletByLabel={MENSTRUAL_LEAVE_COMPLIANCE_BULLET_BY_LABEL}
            section={data.menstrualLeave}
            linkTo={`${tabBase}/menstrual-leave`}
          />
        </Section>
      )}
    </Wrapper>
  );
};

export default GenderFriendly;
