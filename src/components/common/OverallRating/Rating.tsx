import React from 'react';

import styles from './Rating.module.css';

type RatingProps = {
  rating: number;
};

const Rating: React.FC<RatingProps> = ({ rating }) => (
  <div className={styles.rating}>{rating.toFixed(1)} 分</div>
);

export default Rating;
