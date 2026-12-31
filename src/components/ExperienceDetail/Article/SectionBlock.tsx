import React from 'react';

import { Heading, P } from 'common/base';
import OverallRating from 'common/OverallRating';

import styles from './SectionBlock.module.css';

type SectionBlockProps = {
  subtitle: string;
  content: string;
  rating?: number | null;
  subTitleTag?: React.ElementType;
};

const SectionBlock: React.FC<SectionBlockProps> = ({
  subtitle,
  content,
  rating,
  subTitleTag = 'h2',
}) => (
  <section>
    {subtitle && (
      <Heading size="sm" bold Tag={subTitleTag} className={styles.heading}>
        {subtitle}
        {rating ? <OverallRating rating={rating} size="m" /> : null}
      </Heading>
    )}
    <P size="l" className={styles.content}>
      {content}
    </P>
  </section>
);

export default SectionBlock;
