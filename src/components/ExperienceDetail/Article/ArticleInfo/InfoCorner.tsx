import React, { useCallback } from 'react';
import { useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';

import { queryExperience } from 'actions/experience';
import { InterviewExperience, WorkExperience } from 'apis/experience';
import ReportBadge from 'common/button/ReportBadge';
import ExternalLinkIcon from 'common/icons/ExternalLink';

import ReportZone from '../../ReportZone';
import { REPORT_TYPE } from '../../ReportZone/ReportForm/constants';
import styles from '../Article.module.css';

type InfoCornerProps = {
  experience: WorkExperience | InterviewExperience;
  originalLink?: string;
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

export default InfoCorner;
