import cn from 'classnames';
import React from 'react';

import Rating from './Rating';
import styles from './Rating.module.css';
import Thumbs from './Thumbs';

type OverallRatingProps = {
  rating: number;
  size?: 's' | 'm';
  hasRatingNumber?: boolean;
};

const OverallRating: React.FC<OverallRatingProps> = ({
  size,
  rating,
  hasRatingNumber = false,
}) => {
  return (
    <div className={cn(styles.overallRating)}>
      {hasRatingNumber && <Rating rating={rating} />}
      <div className={styles.ratingInfo}>
        <Thumbs size={size} rating={rating} />
      </div>
    </div>
  );
};

export default OverallRating;
