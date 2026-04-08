import { MONTH_NAMES } from "./utils";

export default function SavedNotesList({ dark, notes, currentNoteKey, onSelect }) {
  const otherKeys = Object.keys(notes).filter((k) => k !== currentNoteKey && notes[k]);

  if (otherKeys.length === 0) return null;

  return (
    <div style={{
      marginTop: 12,
      background: dark ? "#0f0f1e" : "#fff",
      borderRadius: 14,
      padding: "16px 24px",
      boxShadow: dark
        ? "0 4px 16px rgba(0,0,0,0.4)"
        : "0 4px 16px rgba(0,0,0,0.07)",
    }}>
      <div style={{
        fontFamily: "'Lato', sans-serif",
        fontSize: 12,
        fontWeight: 700,
        letterSpacing: "0.12em",
        textTransform: "uppercase",
        color: dark ? "#5a5a7a" : "#aaa",
        marginBottom: 10,
      }}>
        Other saved notes
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
        {otherKeys.map((k) => {
          const [y, m] = k.split("-").map(Number);
          return (
            <button
              key={k}
              onClick={() => onSelect(y, m)}
              style={{
                background: dark ? "#1a1a2e" : "#f0ede8",
                border: "none",
                borderRadius: 8,
                padding: "6px 14px",
                cursor: "pointer",
                fontFamily: "'Lato', sans-serif",
                fontSize: 12,
                color: dark ? "#8a8aaa" : "#666",
              }}
            >
              {MONTH_NAMES[m]} {y}
            </button>
          );
        })}
      </div>
    </div>
  );
}
