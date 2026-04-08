"use client";

import { useState, useEffect } from "react";
import { calcDayCount } from "./utils";
import { GLOBAL_STYLES } from "./styles";
import ThemeToggle from "./ThemeToggle";
import BindingHoles from "./BlindingHoles";
import ImagePanel from "./ImagePanel";
import MainPanel from "./MainPanel";
import NotesPanel from "./NotesPanel";
import SavedNotesList from "./SavedNotesList";

export default function WallCalendar() {
  const today = new Date();
  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [hoverDate, setHoverDate] = useState(null);
  const [notes, setNotes] = useState({});
  const [activeNote, setActiveNote] = useState("");
  const [flipping, setFlipping] = useState(false);
  const [dark, setDark] = useState(false);
  const [showHolidayTooltip, setShowHolidayTooltip] = useState(null);

  const noteKey = `${viewYear}-${viewMonth}`;

  useEffect(() => {
    setActiveNote(notes[noteKey] || "");
  }, [noteKey]);

  // ── Navigation ──────────────────────────────────────────────────────────────
  function navigate(dir) {
    setFlipping(true);
    setTimeout(() => {
      const newMonth = viewMonth + dir;
      if (newMonth < 0) {
        setViewMonth(11);
        setViewYear((y) => y - 1);
      } else if (newMonth > 11) {
        setViewMonth(0);
        setViewYear((y) => y + 1);
      } else {
        setViewMonth(newMonth);
      }
      setFlipping(false);
    }, 350);
  }

  // ── Date range selection ─────────────────────────────────────────────────────
  function handleDayClick(date) {
    if (!startDate || (startDate && endDate)) {
      setStartDate(date);
      setEndDate(null);
    } else {
      if (date < startDate) {
        setEndDate(startDate);
        setStartDate(date);
      } else {
        setEndDate(date);
      }
    }
  }

  // ── Notes ────────────────────────────────────────────────────────────────────
  function saveNote() {
    setNotes((n) => ({ ...n, [noteKey]: activeNote }));
  }

  // ── Derived range values ─────────────────────────────────────────────────────
  const effectiveEnd = endDate || hoverDate;
  const rangeStart =
    startDate && effectiveEnd
      ? startDate < effectiveEnd ? startDate : effectiveEnd
      : startDate;
  const rangeEnd =
    startDate && effectiveEnd
      ? startDate < effectiveEnd ? effectiveEnd : startDate
      : null;
  const dayCount = calcDayCount(rangeStart, rangeEnd);

  return (
    <div style={{
      minHeight: "100vh",
      background: dark ? "#1a1a2e" : "#e8e4dc",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "24px 16px",
      fontFamily: "'Georgia', 'Times New Roman', serif",
      transition: "background 0.4s",
    }}>
      <style>{GLOBAL_STYLES}</style>

      <ThemeToggle dark={dark} onToggle={() => setDark((d) => !d)} />

      <div style={{ width: "100%", maxWidth: 980 }}>
        <BindingHoles dark={dark} />

        {/* Calendar card */}
        <div
          className={`calendar-wrap ${flipping ? "flip-enter" : ""}`}
          style={{
            display: "flex",
            borderRadius: 16,
            overflow: "hidden",
            boxShadow: dark
              ? "0 30px 80px rgba(0,0,0,0.7), 0 4px 16px rgba(0,0,0,0.4)"
              : "0 30px 80px rgba(0,0,0,0.25), 0 4px 16px rgba(0,0,0,0.1)",
            background: dark ? "#0f0f1e" : "#fff",
          }}
        >
          <ImagePanel
            dark={dark}
            viewYear={viewYear}
            viewMonth={viewMonth}
            startDate={startDate}
            endDate={endDate}
            dayCount={dayCount}
          />
          <MainPanel
            dark={dark}
            viewYear={viewYear}
            viewMonth={viewMonth}
            today={today}
            rangeStart={rangeStart}
            rangeEnd={rangeEnd}
            startDate={startDate}
            showHolidayTooltip={showHolidayTooltip}
            onNavigate={navigate}
            onDayClick={handleDayClick}
            onMouseEnter={(date, tooltipKey) => {
              setHoverDate(date);
              setShowHolidayTooltip(tooltipKey || null);
            }}
            onMouseLeave={() => {
              setHoverDate(null);
              setShowHolidayTooltip(null);
            }}
            onClearSelection={() => {
              setStartDate(null);
              setEndDate(null);
            }}
          />
        </div>

        <NotesPanel
          dark={dark}
          viewYear={viewYear}
          viewMonth={viewMonth}
          startDate={startDate}
          endDate={endDate}
          dayCount={dayCount}
          activeNote={activeNote}
          savedNote={notes[noteKey]}
          onNoteChange={setActiveNote}
          onSave={saveNote}
          onClear={() => setActiveNote("")}
        />

        <SavedNotesList
          dark={dark}
          notes={notes}
          currentNoteKey={noteKey}
          onSelect={(y, m) => {
            setViewYear(y);
            setViewMonth(m);
          }}
        />
      </div>
    </div>
  );
}
