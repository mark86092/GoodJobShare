import React, { Fragment } from 'react';

import { InterviewExperience } from 'apis/experience';

import formatExperienceInYear from './formatExperienceInYear';
import SalaryContent from './SalaryContent';
import styles from '../Article.module.css';
import InfoBlock, { InfoBlocks } from '../InfoBlock';

type InterviewInfoBlocksProps = {
  experience: InterviewExperience;
  hideContent: boolean;
};

const getInterviewResultStyle = (
  interviewResult: string,
): string | undefined => {
  switch (interviewResult) {
    case '錄取':
      return styles.passed;
    case '未錄取':
      return styles.failed;
    default:
      return undefined;
  }
};

const InterviewInfoBlocks: React.FC<InterviewInfoBlocksProps> = ({
  experience,
  hideContent,
}) => {
  return (
    <Fragment>
      <InfoBlocks>
        <InfoBlock label="地區">{experience.region}</InfoBlock>
        <InfoBlock
          label="面試結果"
          className={getInterviewResultStyle(experience.interview_result)}
        >
          {experience.interview_result}
        </InfoBlock>
        <InfoBlock label="面試時間">
          {experience.interview_time &&
          typeof experience.interview_time.year === 'number' &&
          typeof experience.interview_time.month === 'number'
            ? `${experience.interview_time.year}.${String(
                experience.interview_time.month,
              ).padStart(2, '0')}`
            : '-'}
        </InfoBlock>
        <InfoBlock label="職務經驗">
          {formatExperienceInYear(experience.experience_in_year)}
        </InfoBlock>
      </InfoBlocks>
      <InfoBlocks>
        <InfoBlock label="薪水">
          <SalaryContent salary={experience.salary} hideContent={hideContent} />
        </InfoBlock>
        <InfoBlock label="評分">
          {typeof experience.averageSectionRating === 'number'
            ? `${experience.averageSectionRating.toFixed(1)}分`
            : '-'}
        </InfoBlock>
      </InfoBlocks>
    </Fragment>
  );
};

export default InterviewInfoBlocks;
