import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const REASONS = [
  {
    label:   "POSSIBLE REASON #1",
    title:   "Relatability",
    note:    "Not enough evidence",
    detail:  "The hypothesis: people watch because they see themselves. Counter-evidence: the content is too specific to be universal. Verdict withheld.",
    pos:     0,
    rotate:  "-2deg",
  },
  {
    label:   "POSSIBLE REASON #2",
    title:   "Aesthetic",
    note:    "Still unclear",
    detail:  "Visual style, editing rhythm, colour palette. These are measurable. But measurement doesn't explain the pull. The pull predates the analysis.",
    pos:     1,
    rotate:  "2.5deg",
  },
  {
    label:   "POSSIBLE REASON #3",
    title:   "Personality",
    note:    "Nope",
    detail:  "Closest candidate so far. But personality is a container, not a cause. The case remains open. The investigator is tired.",
    pos:     2,
    rotate:  "-1deg",
  },
];

/* SVG string endpoints: card centers → board center */
const PIN_POSITIONS = [
  { cx: 74,  cy: 80  },
  { cx: 566, cy: 80  },
  { cx: 320, cy: 368 },
];
const CENTER = { cx: 320, cy: 220 };

export default function InvestigationBoard() {
  const [modal, setModal] = useState(null);

  return (
    <section className="page">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "0.6rem" }}
      >
        <div className="page-eyebrow">
          <span className="file-number">FILE — 003</span>
          <span>INVESTIGATION BOARD</span>
        </div>
        <h2 className="page-title">The Board</h2>
        <div className="divider" />
        <p className="page-sub">Every lead ends the same way. Click a card to read the notes.</p>
      </motion.div>

      {/* Board */}
      <motion.div
        className="board"
        initial={{ opacity: 0, scale: 0.97 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9 }}
      >
        {/* Cork texture overlay */}
        <div style={{
          position: "absolute", inset: 0, opacity: 0.04, zIndex: 0,
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.7' numOctaves='3'/%3E%3C/filter%3E%3Crect width='100' height='100' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E")`,
        }} />

        {/* Red strings */}
        <svg className="board-strings" aria-hidden="true">
          {PIN_POSITIONS.map((pin, i) => (
            <line
              key={i}
              x1={CENTER.cx} y1={CENTER.cy}
              x2={pin.cx}    y2={pin.cy}
            />
          ))}
        </svg>

        {/* Center hub */}
        <div className="board-center">?</div>

        {/* Cards */}
        {REASONS.map((r, i) => (
          <motion.div
            key={i}
            className={`board-card card-pos-${r.pos}`}
            style={{ transform: `rotate(${r.rotate})` }}
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.2 }}
            onClick={() => setModal(r)}
          >
            {/* Pin */}
            <svg className="pin" viewBox="0 0 20 20" aria-hidden="true">
              <circle cx="10" cy="6" r="5" fill="#a4393b" />
              <line x1="10" y1="11" x2="10" y2="20" stroke="#7a2a2b" strokeWidth="1.5" />
            </svg>
            <div className="card-label">{r.label}</div>
            <div style={{
              fontFamily: "'Special Elite', monospace",
              fontSize: "0.82rem", color: "var(--ink)", margin: "0.35rem 0",
            }}>
              {r.title}
            </div>
            <div className="card-verdict">❌ {r.note}</div>
          </motion.div>
        ))}

        {/* Case status stamp */}
        <motion.div
          className="case-status"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.9 }}
        >
          <div className="stamp">Unsolved</div>
        </motion.div>
      </motion.div>

      {/* Modal */}
      <AnimatePresence>
        {modal && (
          <motion.div
            className="case-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModal(null)}
          >
            <motion.div
              className="case-modal-inner"
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0,  scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.97 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button className="modal-close-x" onClick={() => setModal(null)} aria-label="Close">✕</button>
              <div style={{
                fontFamily: "'Courier Prime', monospace", fontSize: "0.65rem",
                letterSpacing: "0.12em", color: "var(--red)", textTransform: "uppercase", marginBottom: "0.5rem",
              }}>
                {modal.label}
              </div>
              <h3>{modal.title}</h3>
              <p>{modal.detail}</p>
              <div className="verdict">❌ {modal.note}</div>
              <button className="btn case-modal-close" onClick={() => setModal(null)}>
                Close file
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}