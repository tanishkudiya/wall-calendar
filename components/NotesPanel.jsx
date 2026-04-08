import { useRef } from "react";
import { MONTH_NAMES } from "./utils";

export default function NotesPanel({
  dark,
  viewYear,
  viewMonth,
  startDate,
  endDate,
  dayCount,
  activeNote,
  savedNote,
  onNoteChange,
  onSave,
  onClear,
}) {
  const notesRef = useRef(null);
  const isUnsaved = savedNote && savedNote !== activeNote;
  const isSaved = savedNote && savedNote === activeNote && activeNote;

  return (
    <div
      className="notes-panel"
      style={{
        marginTop: 20,
        background: dark ? "#0f0f1e" : "#fff",
        borderRadius: 16,
        padding: "24px 28px",
        boxShadow: dark
          ? "0 8px 32px rgba(0,0,0,0.5)"
          : "0 8px 32px rgba(0,0,0,0.1)",
      }}
    >
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
        <div style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: 16,
          fontWeight: 700,
          color: dark ? "#e0d8f0" : "#1c1c2e",
        }}>
          📝 Notes
        </div>
        <div style={{
          fontFamily: "'Lato', sans-serif",
          fontSize: 12,
          color: dark ? "#5a5a7a" : "#aaa",
        }}>
          — {MONTH_NAMES[viewMonth]} {viewYear}
          {startDate && endDate && ` · ${startDate.getDate()}–${endDate.getDate()} (${dayCount} days)`}
        </div>
      </div>

      {/* Textarea */}
      <textarea
        className="notes-area"
        ref={notesRef}
        value={activeNote}
        onChange={(e) => onNoteChange(e.target.value)}
        placeholder={`Jot down your plans for ${MONTH_NAMES[viewMonth]}...`}
        rows={4}
        style={{
          width: "100%",
          resize: "vertical",
          background: dark ? "#1a1a2e" : "#faf9f7",
          border: `1px solid ${dark ? "#2e2e4e" : "#e8e4dc"}`,
          borderRadius: 10,
          padding: "12px 16px",
          fontFamily: "'Lato', sans-serif",
          fontSize: 14,
          lineHeight: 1.7,
          color: dark ? "#c8c0e0" : "#333",
          transition: "border 0.2s",
        }}
      />

      {/* Actions */}
      <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 10, gap: 10 }}>
        <button
          onClick={onClear}
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            fontFamily: "'Lato', sans-serif",
            fontSize: 13,
            color: dark ? "#5a5a7a" : "#aaa",
          }}
        >
          Clear
        </button>
        <button
          className="save-btn"
          onClick={onSave}
          style={{
            background: dark ? "#5b6ef5" : "#3a4fd8",
            color: "#fff",
            border: "none",
            borderRadius: 8,
            padding: "8px 22px",
            cursor: "pointer",
            fontFamily: "'Lato', sans-serif",
            fontSize: 13,
            fontWeight: 700,
            letterSpacing: "0.05em",
          }}
        >
          Save Note
        </button>
      </div>

      {/* Status messages */}
      {isUnsaved && (
        <div style={{
          marginTop: 8,
          fontFamily: "'Lato', sans-serif",
          fontSize: 12,
          color: dark ? "#5a5a7a" : "#bbb",
          fontStyle: "italic",
        }}>
          Unsaved changes
        </div>
      )}
      {isSaved && (
        <div style={{
          marginTop: 8,
          fontFamily: "'Lato', sans-serif",
          fontSize: 12,
          color: dark ? "#7a9a7a" : "#6a9a6a",
        }}>
          ✓ Note saved
        </div>
      )}
    </div>
  );
}
