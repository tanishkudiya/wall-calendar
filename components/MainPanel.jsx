import { MONTH_NAMES, buildCalendarCells } from "./utils";
import CalendarGrid from "./CalendarGrid";
import CalendarLegend from "./CalendarLegend";

export default function MainPanel({
  dark,
  viewYear,
  viewMonth,
  today,
  rangeStart,
  rangeEnd,
  startDate,
  showHolidayTooltip,
  onNavigate,
  onDayClick,
  onMouseEnter,
  onMouseLeave,
  onClearSelection,
}) {
  const cells = buildCalendarCells(viewYear, viewMonth);

  return (
    <div
      className="main-panel"
      style={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        background: dark ? "#0f0f1e" : "#fff",
        padding: "28px 24px 24px",
      }}
    >
      {/* Navigation */}
      <div style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: 20,
      }}>
        <button
          className="nav-btn"
          onClick={() => onNavigate(-1)}
          style={{
            background: dark ? "#1e1e3a" : "#f0ede8",
            border: "none",
            borderRadius: 8,
            padding: "8px 14px",
            fontSize: 18,
            color: dark ? "#8a8aaa" : "#666",
          }}
        >
          ‹
        </button>
        <div style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: 20,
          fontWeight: 700,
          color: dark ? "#e0d8f0" : "#1c1c2e",
          letterSpacing: "0.02em",
        }}>
          {MONTH_NAMES[viewMonth]} {viewYear}
        </div>
        <button
          className="nav-btn"
          onClick={() => onNavigate(1)}
          style={{
            background: dark ? "#1e1e3a" : "#f0ede8",
            border: "none",
            borderRadius: 8,
            padding: "8px 14px",
            fontSize: 18,
            color: dark ? "#8a8aaa" : "#666",
          }}
        >
          ›
        </button>
      </div>

      <CalendarGrid
        dark={dark}
        cells={cells}
        viewYear={viewYear}
        viewMonth={viewMonth}
        today={today}
        rangeStart={rangeStart}
        rangeEnd={rangeEnd}
        showHolidayTooltip={showHolidayTooltip}
        onDayClick={onDayClick}
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
      />

      <CalendarLegend
        dark={dark}
        startDate={startDate}
        onClear={onClearSelection}
      />
    </div>
  );
}
