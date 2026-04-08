import { HOLIDAYS } from "./utils";

export default function CalendarDay({
  cell,
  idx,
  date,
  dark,
  today,
  rangeStart,
  rangeEnd,
  showHolidayTooltip,
  isSameDay,
  isInRange,
  onDayClick,
  onMouseEnter,
  onMouseLeave,
}) {
  const isToday = date && isSameDay(date, today);
  const isStart = date && isSameDay(date, rangeStart);
  const isEnd = date && rangeEnd && isSameDay(date, rangeEnd);
  const inRange = date && isInRange(date, rangeStart, rangeEnd);
  const isWeekend = idx % 7 >= 5;
  const holidayKey = `${/* viewMonth is 0-indexed, HOLIDAYS keys are 1-indexed */ date ? date.getMonth() + 1 : 0}-${cell.day}`;
  const holiday = cell.current && HOLIDAYS[holidayKey];

  return (
    <div
      className="cal-day"
      style={{
        position: "relative",
        textAlign: "center",
        padding: "6px 2px",
        cursor: cell.current ? "pointer" : "default",
        background:
          isStart || isEnd
            ? dark ? "#5b6ef5" : "#3a4fd8"
            : inRange
            ? dark ? "rgba(91,110,245,0.18)" : "rgba(58,79,216,0.1)"
            : "transparent",
        borderTopLeftRadius: isStart ? 10 : inRange ? 0 : 8,
        borderBottomLeftRadius: isStart ? 10 : inRange ? 0 : 8,
        borderTopRightRadius: isEnd ? 10 : inRange ? 0 : 8,
        borderBottomRightRadius: isEnd ? 10 : inRange ? 0 : 8,
      }}
      onClick={() => cell.current && onDayClick(date)}
      onMouseEnter={() => cell.current && onMouseEnter(date, holiday ? holidayKey : null)}
      onMouseLeave={onMouseLeave}
    >
      <span style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        width: 30,
        height: 30,
        borderRadius: "50%",
        fontFamily: "'Lato', sans-serif",
        fontSize: 13,
        fontWeight: isToday ? 700 : 400,
        color: !cell.current
          ? dark ? "#2e2e4e" : "#ccc"
          : isStart || isEnd
          ? "#fff"
          : isToday
          ? dark ? "#5b6ef5" : "#3a4fd8"
          : isWeekend
          ? dark ? "#7a8aff" : "#5b6ef5"
          : dark ? "#c8c0e0" : "#1c1c2e",
        background:
          isToday && !isStart && !isEnd
            ? dark ? "rgba(91,110,245,0.25)" : "rgba(58,79,216,0.12)"
            : "none",
        border:
          isToday && !isStart && !isEnd
            ? `2px solid ${dark ? "#5b6ef5" : "#3a4fd8"}`
            : "2px solid transparent",
      }}>
        {cell.day}
      </span>

      {holiday && (
        <div
          className="holiday-dot"
          style={{
            position: "absolute",
            bottom: 3,
            left: "50%",
            transform: "translateX(-50%)",
            width: 4,
            height: 4,
            borderRadius: "50%",
            background: dark ? "#ff6b8a" : "#e53e6d",
          }}
        />
      )}

      {showHolidayTooltip === holidayKey && holiday && (
        <div className="tooltip">{holiday}</div>
      )}
    </div>
  );
}
