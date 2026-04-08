import { useState, useEffect } from "react";
import { MONTH_IMAGES, MONTH_NAMES } from "./utils";

export default function ImagePanel({ dark, viewYear, viewMonth, startDate, endDate, dayCount }) {
  const [imgLoaded, setImgLoaded] = useState(false);
  const image = MONTH_IMAGES[viewMonth];

  useEffect(() => {
    setImgLoaded(false);
  }, [viewMonth]);

  return (
    <div
      className="image-panel"
      style={{
        width: "42%",
        minWidth: 260,
        position: "relative",
        overflow: "hidden",
        background: dark ? "#1a1a2e" : "#ccc",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <img
        src={image}
        alt={MONTH_NAMES[viewMonth]}
        onLoad={() => setImgLoaded(true)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          position: "absolute",
          inset: 0,
          opacity: imgLoaded ? 1 : 0,
          transition: "opacity 0.6s",
          filter: dark
            ? "brightness(0.75) saturate(0.85)"
            : "brightness(0.9) saturate(1.05)",
        }}
      />

      {/* Gradient overlay */}
      <div style={{
        position: "absolute",
        inset: 0,
        background: "linear-gradient(to bottom, transparent 45%, rgba(0,0,0,0.75) 100%)",
      }} />

      {/* Month label */}
      <div style={{
        position: "absolute",
        bottom: 0, left: 0, right: 0,
        padding: "32px 28px 28px",
        textAlign: "right",
      }}>
        <div style={{
          fontFamily: "'Lato', sans-serif",
          fontSize: 13,
          fontWeight: 300,
          letterSpacing: "0.25em",
          color: "rgba(255,255,255,0.8)",
          textTransform: "uppercase",
          marginBottom: 2,
        }}>
          {viewYear}
        </div>
        <div style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: 38,
          fontWeight: 900,
          color: "#fff",
          lineHeight: 1,
          letterSpacing: "-0.01em",
          textShadow: "0 2px 12px rgba(0,0,0,0.4)",
        }}>
          {MONTH_NAMES[viewMonth]}
        </div>
      </div>

      {/* Range badge */}
      {startDate && endDate && (
        <div style={{
          position: "absolute",
          top: 18,
          left: 18,
          background: "rgba(255,255,255,0.15)",
          backdropFilter: "blur(8px)",
          border: "1px solid rgba(255,255,255,0.3)",
          borderRadius: 10,
          padding: "8px 14px",
          color: "#fff",
          fontFamily: "'Lato', sans-serif",
          fontSize: 12,
          fontWeight: 700,
          letterSpacing: "0.05em",
        }}>
          📅 {startDate.getDate()} – {endDate.getDate()} {MONTH_NAMES[endDate.getMonth()]}
          <br />
          ⏱ {dayCount} days
        </div>
      )}
    </div>
  );
}
