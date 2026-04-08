import { DAY_NAMES } from "./utils";
import CalendarDay from "./CalendarDay";
import { isSameDay, isInRange } from "./utils";

export default function CalendarGrid({
  dark,
  cells,
  viewYear,
  viewMonth,
  today,
  rangeStart,
  rangeEnd,
  showHolidayTooltip,
  onDayClick,
  onMouseEnter,
  onMouseLeave,
}) {
  return (
    <>
      {/* Day name headers */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(7, 1fr)",
        gap: 4,
        marginBottom: 6,
      }}>
        {DAY_NAMES.map((d) => (
          <div
            key={d}
            style={{
              textAlign: "center",
              fontFamily: "'Lato', sans-serif",
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: "0.12em",
              color:
                d === "Sat" || d === "Sun"
                  ? dark ? "#7a8aff" : "#5b6ef5"
                  : dark ? "#5a5a7a" : "#999",
              textTransform: "uppercase",
              paddingBottom: 6,
            }}
          >
            {d}
          </div>
        ))}
      </div>

      {/* Day cells */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(7, 1fr)",
        gap: 3,
        flex: 1,
      }}>
        {cells.map((cell, idx) => {
          const date = cell.current
            ? new Date(viewYear, viewMonth, cell.day)
            : null;

          return (
            <CalendarDay
              key={idx}
              cell={cell}
              idx={idx}
              date={date}
              dark={dark}
              today={today}
              rangeStart={rangeStart}
              rangeEnd={rangeEnd}
              showHolidayTooltip={showHolidayTooltip}
              isSameDay={isSameDay}
              isInRange={isInRange}
              onDayClick={onDayClick}
              onMouseEnter={onMouseEnter}
              onMouseLeave={onMouseLeave}
            />
          );
        })}
      </div>
    </>
  );
}
