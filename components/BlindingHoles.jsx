export default function BindingHoles({ dark }) {
  return (
    <div style={{ display: "flex", justifyContent: "center", gap: 18, marginBottom: 8 }}>
      {Array.from({ length: 13 }).map((_, i) => (
        <div
          key={i}
          style={{
            width: 14,
            height: 14,
            borderRadius: "50%",
            background: dark ? "#2d2d4e" : "#b5a99a",
            border: `2px solid ${dark ? "#3d3d6e" : "#8a7d6e"}`,
            boxShadow: "0 2px 4px rgba(0,0,0,0.2)",
          }}
        />
      ))}
    </div>
  );
}
