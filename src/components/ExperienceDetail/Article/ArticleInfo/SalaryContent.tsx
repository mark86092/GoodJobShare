import faLock from '@fortawesome/fontawesome-free-solid/faLock';
import FontAwesomeIcon from '@fortawesome/react-fontawesome';
import React, { Fragment } from 'react';

import { InterviewExperience, WorkExperience } from 'apis/experience';
import { formatSalary, formatSalaryRange } from 'common/formatter';

import styles from '../Article.module.css';

type SalaryContentProps = {
  salary: (WorkExperience | InterviewExperience)['salary'];
  hideContent: boolean;
};

const SalaryContent: React.FC<SalaryContentProps> = ({
  salary,
  hideContent,
}) => {
  if (!salary) {
    return <Fragment>-</Fragment>;
  }
  if (hideContent) {
    return (
      <Fragment>
        <FontAwesomeIcon icon={faLock} className={styles.lock} />
        {formatSalaryRange(salary)}
      </Fragment>
    );
  }
  return <Fragment>{formatSalary(salary)}</Fragment>;
};

export default SalaryContent;
