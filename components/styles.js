export const GLOBAL_STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;900&family=Lato:wght@300;400;700&display=swap');
  * { box-sizing: border-box; }
  .cal-day:hover { transform: scale(1.08); }
  .cal-day { transition: transform 0.15s, background 0.15s, color 0.15s; }
  .nav-btn:hover { opacity: 0.7; transform: scale(1.1); }
  .nav-btn { transition: all 0.2s; cursor: pointer; }
  .flip-enter { animation: flipIn 0.35s cubic-bezier(.4,0,.2,1); }
  @keyframes flipIn {
    from { opacity: 0; transform: rotateY(90deg) scaleX(0.5); }
    to   { opacity: 1; transform: rotateY(0deg) scaleX(1); }
  }
  .notes-area:focus { outline: none; box-shadow: 0 0 0 2px #5b9bd5; }
  .save-btn:hover { filter: brightness(1.12); transform: translateY(-1px); }
  .save-btn { transition: all 0.18s; }
  .theme-btn:hover { transform: rotate(20deg) scale(1.15); }
  .theme-btn { transition: all 0.25s; cursor: pointer; }
  .holiday-dot { animation: pop 0.3s cubic-bezier(.4,0,.2,1); }
  @keyframes pop { from { transform: scale(0); } to { transform: scale(1); } }
  .tooltip {
    position: absolute; bottom: calc(100% + 6px); left: 50%; transform: translateX(-50%);
    background: #1c1c2e; color: #fff; padding: 4px 10px; border-radius: 6px;
    font-size: 11px; white-space: nowrap; pointer-events: none; z-index: 100;
    font-family: 'Lato', sans-serif; letter-spacing: 0.04em;
  }
  @media (max-width: 700px) {
    .calendar-wrap { flex-direction: column !important; }
    .image-panel { width: 100% !important; min-height: 220px !important; border-radius: 12px 12px 0 0 !important; }
    .main-panel { border-radius: 0 0 12px 12px !important; }
    .notes-panel { margin-top: 16px !important; }
  }
`;
