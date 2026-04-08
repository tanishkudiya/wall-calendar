export const MONTH_IMAGES = {
  0: "/0.jpg", 
  1: "/1.jpg", 
  2: "/2.jpg", 
  3: "/3.jpg",  
  4: "/4.jpg", 
  5: "/5.jpg", 
  6: "/6.jpg", 
  7: "/7.jpg", 
  8: "/8.jpg", 
  9: "/9.jpg", 
  10: "/10.jpg", 
  11: "/11.jpg", 
};

export const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

export const DAY_NAMES = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export const HOLIDAYS = {
  "1-1": "New Year's Day",
  "2-14": "Valentine's Day",
  "3-17": "St. Patrick's Day",
  "4-22": "Earth Day",
  "5-1": "Labour Day",
  "6-21": "Summer Solstice",
  "7-4": "Independence Day",
  "8-15": "Assumption Day",
  "9-5": "Labour Day (CA)",
  "10-31": "Halloween",
  "11-11": "Veterans Day",
  "12-25": "Christmas Day",
};

export function getDaysInMonth(year, month) {
  return new Date(year, month + 1, 0).getDate();
}

export function getFirstDayOfMonth(year, month) {
  const day = new Date(year, month, 1).getDay();
  return day === 0 ? 6 : day - 1; // Monday = 0
}

export function isSameDay(a, b) {
  return (
    a && b &&
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

export function isInRange(date, start, end) {
  if (!start || !end || !date) return false;
  const d = date.getTime(), s = start.getTime(), e = end.getTime();
  return d > Math.min(s, e) && d < Math.max(s, e);
}

export function buildCalendarCells(year, month) {
  const daysInMonth = getDaysInMonth(year, month);
  const firstDay = getFirstDayOfMonth(year, month);
  const prevDays = getDaysInMonth(year, month === 0 ? 11 : month - 1);

  const cells = [];
  for (let i = 0; i < firstDay; i++) {
    cells.push({ day: prevDays - firstDay + 1 + i, current: false });
  }
  for (let i = 1; i <= daysInMonth; i++) {
    cells.push({ day: i, current: true });
  }
  const remaining = 42 - cells.length;
  for (let i = 1; i <= remaining; i++) {
    cells.push({ day: i, current: false });
  }
  return cells;
}

export function calcDayCount(rangeStart, rangeEnd) {
  if (!rangeStart || !rangeEnd) return 0;
  return Math.max(
    1,
    Math.abs(Math.ceil((rangeEnd - rangeStart) / (1000 * 60 * 60 * 24))) + 1
  );
}
