import { formatYearMonth } from 'utils/dateUtil';

export const formatType = type => {
  switch (type) {
    case 'work':
      return '評價';
    case 'interview':
      return '面試心得';
    case 'intern':
      return '實習心得';
    default:
      return '評價';
  }
};

export const formatCreatedAt = createdAt =>
  formatYearMonth(new Date(createdAt));
