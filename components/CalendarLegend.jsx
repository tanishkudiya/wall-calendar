export default function CalendarLegend({ dark, startDate, onClear }) {
  return (
    <div style={{
      display: "flex",
      gap: 16,
      marginTop: 12,
      paddingTop: 12,
      borderTop: `1px solid ${dark ? "#1e1e3a" : "#f0ede8"}`,
      fontFamily: "'Lato', sans-serif",
      fontSize: 11,
      color: dark ? "#5a5a7a" : "#aaa",
      alignItems: "center",
      flexWrap: "wrap",
    }}>
      <span style={{ display: "flex", alignItems: "center", gap: 5 }}>
        <span style={{
          display: "inline-block", width: 10, height: 10, borderRadius: "50%",
          background: dark ? "#5b6ef5" : "#3a4fd8",
        }} />
        Selected
      </span>
      <span style={{ display: "flex", alignItems: "center", gap: 5 }}>
        <span style={{
          display: "inline-block", width: 10, height: 10, borderRadius: "50%",
          background: dark ? "rgba(91,110,245,0.18)" : "rgba(58,79,216,0.1)",
          border: `1px solid ${dark ? "#5b6ef5" : "#3a4fd8"}`,
        }} />
        In range
      </span>
      <span style={{ display: "flex", alignItems: "center", gap: 5 }}>
        <span style={{
          display: "inline-block", width: 6, height: 6, borderRadius: "50%",
          background: dark ? "#ff6b8a" : "#e53e6d",
        }} />
        Holiday
      </span>
      {startDate && (
        <button
          onClick={onClear}
          style={{
            marginLeft: "auto",
            background: "none",
            border: "none",
            cursor: "pointer",
            color: dark ? "#5a5a7a" : "#aaa",
            fontSize: 11,
            fontFamily: "'Lato', sans-serif",
            textDecoration: "underline",
          }}
        >
          Clear selection
        </button>
      )}
    </div>
  );
}
