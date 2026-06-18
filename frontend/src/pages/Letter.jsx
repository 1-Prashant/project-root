import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const SHAYARI = [
  "kalam thodi kamzor hai humari",
  "taarifein tumhari ek saath nahi likh payegi",
  "apni aankho se kaho zara kam itrae",
  "inhe pata hai shuruaat inhi se hogi",
];

function Envelope({ onClick }) {
  return (
    <motion.div
      animate={{ y: [0, -14, 0] }}
      transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
      onClick={onClick}
      className="letter-envelope"
      role="button"
      tabIndex={0}
      aria-label="Open the letter"
      onKeyDown={(e) => e.key === "Enter" && onClick()}
      style={{ cursor: "pointer" }}
    >
      <svg width="180" height="130" viewBox="0 0 180 130" aria-hidden="true">
        {/* Envelope body */}
        <rect x="4" y="24" width="172" height="102" rx="3"
          fill="#faf6ed" stroke="#b0a898" strokeWidth="1.2" />
        {/* Shadow */}
        <rect x="6" y="26" width="172" height="102" rx="3"
          fill="none" stroke="rgba(30,26,22,0.06)" strokeWidth="3" />
        {/* Envelope flap (open) */}
        <path d="M4 24 L90 78 L176 24" fill="none" stroke="#b0a898" strokeWidth="1.2" />
        <path d="M4 24 L90 78 L176 24 L176 26 L4 26 Z"
          fill="#f5f0e8" stroke="none" />
        {/* Bottom fold lines */}
        <line x1="4" y1="126" x2="72" y2="78" stroke="#b0a898" strokeWidth="0.8" opacity="0.5" />
        <line x1="176" y1="126" x2="108" y2="78" stroke="#b0a898" strokeWidth="0.8" opacity="0.5" />
        {/* Wax seal */}
        <circle cx="90" cy="97" r="14" fill="#8b2e2e" opacity="0.85" />
        <circle cx="90" cy="97" r="10" fill="none" stroke="#faf6ed" strokeWidth="0.8" opacity="0.6" />
        <text x="90" y="101" textAnchor="middle"
          fontFamily="'DM Serif Display', serif" fontSize="9"
          fill="#faf6ed" opacity="0.9"
        >✦</text>
        {/* Hint text */}
        <text x="90" y="16" textAnchor="middle"
          fontFamily="'Courier Prime', monospace" fontSize="8"
          fill="#b0a898" letterSpacing="0.08em"
        >tap to open</text>
      </svg>
    </motion.div>
  );
}

export default function Letter() {
  const [open, setOpen] = useState(false);

  return (
    <section className="page page-soft" style={{ minHeight: "100vh" }}>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "0.6rem" }}
      >
        <div className="eyebrow">
          <span className="eyebrow-line" />
          unsent
          <span className="eyebrow-line" />
        </div>
        <h2 className="section-title">A letter I <em>never sent.</em></h2>
        <p className="section-sub">Written somewhere between 2 AM and honesty.</p>
      </motion.div>

      <AnimatePresence mode="wait">
        {!open ? (
          <motion.div
            key="envelope"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85, y: -20 }}
            transition={{ duration: 0.5 }}
            style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "1.2rem" }}
          >
            <Envelope onClick={() => setOpen(true)} />
            <p style={{
              fontFamily: "var(--font-mono)", fontSize: "0.62rem",
              color: "var(--ink-faint)", letterSpacing: "0.12em", textTransform: "uppercase",
            }}>
              for you, if you ever find this
            </p>
          </motion.div>
        ) : (
          <motion.div
            key="letter"
            initial={{ opacity: 0, y: 30, scale: 0.97 }}
            animate={{ opacity: 1, y: 0,  scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="letter-paper paper-card"
          >
            {/* Paper lines */}
            <svg
              aria-hidden="true"
              style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none", opacity: 0.35 }}
            >
              {[70, 108, 146, 184, 222, 260, 298, 336].map((y, i) => (
                <line key={i} x1="2.5rem" y1={y} x2="calc(100% - 2.5rem)" y2={y}
                  stroke="#b0a898" strokeWidth="0.5" />
              ))}
              {/* Left margin line */}
              <line x1="2rem" y1="0" x2="2rem" y2="100%"
                stroke="#c9a227" strokeWidth="0.6" opacity="0.3" />
            </svg>

            <div className="letter-date">written — sometime recently</div>

            <div className="letter-body">
              <span>I don't fully understand it.</span>{"\n\n"}
              <span>The way your content shows up and I just — stop. Whatever I was doing stops mattering for a while. That doesn't happen often.</span>{"\n\n"}
              <span>I've tried to explain it to myself. I've run out of explanations. So instead, someone once wrote it better than I could —</span>{"\n\n"}

              {/* Shayari block */}
              <div style={{
                borderLeft: "2px solid var(--gold)",
                paddingLeft: "1.2rem",
                margin: "1.2rem 0",
              }}>
                {SHAYARI.map((line, i) => (
                  <span key={i} className="shayari-line">{line}</span>
                ))}
              </div>

              <span>I don't know if you'll ever see this. But I think it was worth saying anyway.</span>
            </div>

            <div className="letter-sign">— someone who keeps watching</div>

            <button
              className="btn"
              style={{ marginTop: "2rem" }}
              onClick={() => setOpen(false)}
            >
              Close ↑
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}