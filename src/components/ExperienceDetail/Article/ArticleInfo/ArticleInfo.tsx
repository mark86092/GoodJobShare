import React from 'react';

import {
  ExperienceType,
  InterviewExperience,
  WorkExperience,
} from 'apis/experience';

import InfoCorner from './InfoCorner';
import InterviewInfoBlocks from './InterviewInfoBlocks';
import WorkInfoBlocks from './WorkInfoBlocks';
import styles from '../Article.module.css';

type ArticleInfoProps = {
  experience: WorkExperience | InterviewExperience;
  hideContent: boolean;
  originalLink?: string;
};

const ArticleInfo: React.FC<ArticleInfoProps> = ({
  experience,
  hideContent,
  originalLink,
}) => {
  return (
    <div className={styles.info}>
      <InfoCorner experience={experience} originalLink={originalLink} />
      {experience.type === ExperienceType.INTERVIEW && (
        <InterviewInfoBlocks
          experience={experience}
          hideContent={hideContent}
        />
      )}
      {experience.type === ExperienceType.WORK && (
        <WorkInfoBlocks experience={experience} hideContent={hideContent} />
      )}
    </div>
  );
};

export default ArticleInfo;
