export const MONTH_IMAGES = {
  0: "https://images.unsplash.com/photo-1547756536-cde3673fa2e5?w=800&q=80", // Jan - snowy winter
  1: "https://images.unsplash.com/photo-1482192596544-9eb780fc7f66?w=800&q=80", // Feb - cold winter
  2: "https://images.unsplash.com/photo-1458966480358-a0ac42de0a7a?w=800&q=80", // Mar - spring blossoms
  3: "https://images.pexels.com/photos/414612/pexels-photo-414612.jpeg?w=800&q=80", // April – spring blossoms 🌸 // Apr - flowers bloom
  4: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800&q=80", // May - greenery
  5: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80", // Jun - beach/summer
  6: "https://images.unsplash.com/photo-1502082553048-f009c37129b9?w=800&q=80", // Jul - hot sunny
  7: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=800&q=80", // Aug - sunset/monsoon vibes
  8: "https://images.unsplash.com/photo-1476041800959-2f6bb412c8ce?w=800&q=80", // Sep - autumn start
  9: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800&q=80", // Oct - fall leaves
  10: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=800&q=80", // Nov - foggy / pre-winter
  11: "https://images.unsplash.com/photo-1483921020237-2ff51e8e4b22?w=800&q=80", // Dec - snowy winter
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
