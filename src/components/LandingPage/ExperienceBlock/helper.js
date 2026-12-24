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

export const formatCreatedAt = createdAt => {
  const date = new Date(Date.parse(createdAt));
  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  return `${year} 年 ${month} 月`;
};
