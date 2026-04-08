export default function ThemeToggle({ dark, onToggle }) {
  return (
    <button
      className="theme-btn"
      onClick={onToggle}
      title="Toggle theme"
      style={{
        position: "fixed",
        top: 20,
        right: 20,
        background: "none",
        border: "none",
        fontSize: 26,
        zIndex: 999,
        padding: 8,
      }}
    >
      {dark ? "☀️" : "🌙"}
    </button>
  );
}
