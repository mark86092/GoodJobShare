import React, { Fragment } from 'react';

import { WorkExperience } from 'apis/experience';
import { GENDER_TRANSLATION } from 'components/ShareExperience/constants';

import formatExperienceInYear from './formatExperienceInYear';
import SalaryContent from './SalaryContent';
import InfoBlock, { InfoBlocks } from '../InfoBlock';
import RatingInfo from '../RatingInfo';

type WorkInfoBlocksProps = {
  experience: WorkExperience;
  hideContent: boolean;
};

const WorkInfoBlocks: React.FC<WorkInfoBlocksProps> = ({
  experience,
  hideContent,
}) => {
  return (
    <Fragment>
      <InfoBlocks>
        <InfoBlock label="地點">{experience.region}</InfoBlock>
        <InfoBlock label="工時">
          {typeof experience.week_work_time === 'number'
            ? `${experience.week_work_time} 小時/週`
            : '-'}
        </InfoBlock>
        <RatingInfo
          rating={experience.averageSectionRating}
          recommend={experience.recommend_to_others}
        />
      </InfoBlocks>
      <InfoBlocks>
        <InfoBlock label="職等">{experience.jobLevel}</InfoBlock>
        <InfoBlock label="職務經驗">
          {formatExperienceInYear(experience.experience_in_year)}
        </InfoBlock>
        <InfoBlock label="薪資">
          <SalaryContent salary={experience.salary} hideContent={hideContent} />
        </InfoBlock>
      </InfoBlocks>
      <InfoBlocks>
        <InfoBlock label="廠區/門市/分公司/團隊">{experience.sector}</InfoBlock>
        <InfoBlock label="性別">
          {experience.gender && GENDER_TRANSLATION[experience.gender]}
        </InfoBlock>
      </InfoBlocks>
    </Fragment>
  );
};

export default WorkInfoBlocks;
