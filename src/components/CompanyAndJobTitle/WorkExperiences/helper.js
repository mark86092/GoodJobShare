import { formatYearMonth } from 'utils/dateUtil';

export const formatCreatedAt = createdAt =>
  formatYearMonth(new Date(createdAt));

export const formatWeekWorkTime = weekWorkTime => `${weekWorkTime} 小時 / 週`;
