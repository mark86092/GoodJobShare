import faLock from '@fortawesome/fontawesome-free-solid/faLock';
import FontAwesomeIcon from '@fortawesome/react-fontawesome';
import React, { Fragment, useCallback } from 'react';
import { useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';

import { queryExperience } from 'actions/experience';
import {
  ExperienceType,
  InterviewExperience,
  WorkExperience,
} from 'apis/experience';
import ReportBadge from 'common/button/ReportBadge';
import { formatSalary, formatSalaryRange } from 'common/formatter';
import ExternalLinkIcon from 'common/icons/ExternalLink';
import { GENDER_TRANSLATION } from 'components/ShareExperience/constants';

import styles from './Article.module.css';
import InfoBlock, { InfoBlocks } from './InfoBlock';
import RatingInfo from './RatingInfo';
import ReportZone from '../ReportZone';
import { REPORT_TYPE } from '../ReportZone/ReportForm/constants';

type ArticleInfoProps = {
  experience: WorkExperience | InterviewExperience;
  hideContent: boolean;
  originalLink?: string;
};

type InterviewInfoBlocksProps = {
  experience: InterviewExperience;
  hideContent: boolean;
};

type WorkInfoBlocksProps = {
  experience: WorkExperience;
  hideContent: boolean;
};

type InfoCornerProps = Pick<ArticleInfoProps, 'experience' | 'originalLink'>;

const formatExperienceInYear = (year: number | null): string | null => {
  if (Number.isInteger(year)) {
    if (year === 0) {
      return '不到 1 年';
    } else {
      return `${year} 年`;
    }
  } else {
    return null;
  }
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
          {experience.salary ? (
            hideContent ? (
              <React.Fragment>
                <FontAwesomeIcon icon={faLock} className={styles.lock} />
                {formatSalaryRange(experience.salary)}
              </React.Fragment>
            ) : (
              formatSalary(experience.salary)
            )
          ) : (
            '-'
          )}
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
          {experience.salary ? (
            hideContent ? (
              <React.Fragment>
                <FontAwesomeIcon icon={faLock} className={styles.lock} />
                {formatSalaryRange(experience.salary)}
              </React.Fragment>
            ) : (
              formatSalary(experience.salary)
            )
          ) : (
            '-'
          )}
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

const InfoCorner: React.FC<InfoCornerProps> = ({
  experience,
  originalLink,
}) => {
  const dispatch = useDispatch();
  const onCloseReport = useCallback(() => {
    dispatch(queryExperience(experience.id));
  }, [experience.id, dispatch]);

  return (
    <div className={styles.infoCorner}>
      {experience.reportCount > 0 && (
        <ReportZone
          id={experience.id}
          reportType={REPORT_TYPE.EXPERIENCE}
          reports={experience.reports}
          reportCount={experience.reportCount}
          onCloseReport={onCloseReport}
        >
          <ReportBadge
            reportCount={experience.reportCount}
            reportText="有使用者回報"
          />
        </ReportZone>
      )}
      {originalLink && (
        <Link className={styles.originalLink} to={originalLink}>
          <span role="img" aria-label="link">
            <ExternalLinkIcon />
          </span>
        </Link>
      )}
    </div>
  );
};

const Aside: React.FC<ArticleInfoProps> = ({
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

export default Aside;
