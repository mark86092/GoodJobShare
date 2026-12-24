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

export default formatExperienceInYear;
