import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const LINES = [
  "I've been trying to figure this out for a while.",
  "Why your content feels different from everything else.",
  "I still don't have an answer.",
];

function InkParticles() {
  return (
    <svg
      aria-hidden="true"
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none", zIndex: 0, opacity: 0.4 }}
      preserveAspectRatio="xMidYMid slice"
    >
      {/* Scattered ink dots */}
      {[
        [12,  8], [88, 15], [22, 78], [91, 62], [45, 92],
        [6,  44], [74, 88], [55, 18], [33, 55], [80, 35],
        [18, 30], [66, 72], [42, 10], [95, 48], [28, 85],
      ].map(([cx, cy], i) => (
        <circle
          key={i}
          cx={`${cx}%`} cy={`${cy}%`}
          r={1 + (i % 3) * 0.7}
          fill="#9a7a1a"
          opacity={0.2 + (i % 4) * 0.1}
        />
      ))}
      {/* Faint horizontal rules like notebook paper */}
      {[20, 35, 50, 65, 80].map((y, i) => (
        <line
          key={i}
          x1="5%" y1={`${y}%`} x2="95%" y2={`${y}%`}
          stroke="#1e1a16" strokeWidth="0.4" opacity="0.05"
        />
      ))}
      {/* Corner ornament top-right */}
      <g opacity="0.12" transform="translate(88%, 4%)">
        <circle cx="0" cy="0" r="18" fill="none" stroke="#9a7a1a" strokeWidth="0.8" />
        <circle cx="0" cy="0" r="12" fill="none" stroke="#9a7a1a" strokeWidth="0.4" strokeDasharray="2 3" />
      </g>
    </svg>
  );
}

export default function Landing({ onNext }) {
  const [done,       setDone]       = useState([]);
  const [lineIdx,    setLineIdx]    = useState(0);
  const [charIdx,    setCharIdx]    = useState(0);
  const [current,    setCurrent]    = useState("");
  const [showBtn,    setShowBtn]    = useState(false);

  useEffect(() => {
    if (lineIdx >= LINES.length) {
      setTimeout(() => setShowBtn(true), 600);
      return;
    }
    if (charIdx < LINES[lineIdx].length) {
      const t = setTimeout(() => {
        setCurrent((p) => p + LINES[lineIdx][charIdx]);
        setCharIdx((p) => p + 1);
      }, 46);
      return () => clearTimeout(t);
    } else {
      const t = setTimeout(() => {
        setDone((p) => [...p, LINES[lineIdx]]);
        setCurrent(""); setCharIdx(0); setLineIdx((p) => p + 1);
      }, 700);
      return () => clearTimeout(t);
    }
  }, [charIdx, lineIdx]);

  return (
    <section className="page page-light" style={{ minHeight: "100vh" }}>
      <InkParticles />

      {/* Eyebrow */}
      <motion.div
        className="eyebrow"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.2 }}
        style={{ position: "relative", zIndex: 1 }}
      >
        <span className="eyebrow-line" />
        a note, of sorts
        <span className="eyebrow-line" />
      </motion.div>

      {/* Typewriter */}
      <div style={{
        maxWidth: "520px", width: "100%", zIndex: 1,
        display: "flex", flexDirection: "column", gap: "1rem",
      }}>
        {done.map((line, i) => (
          <motion.p
            key={i}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{
              fontFamily: "'Lora', serif",
              fontSize: "clamp(1.15rem, 2.8vw, 1.45rem)",
              color: i === 2 ? "var(--ink-muted)" : "var(--ink-soft)",
              lineHeight: 1.65,
              fontStyle: i === 2 ? "italic" : "normal",
            }}
          >
            {line}
          </motion.p>
        ))}
        {lineIdx < LINES.length && (
          <p style={{
            fontFamily: "'Lora', serif",
            fontSize: "clamp(1.15rem, 2.8vw, 1.45rem)",
            color: lineIdx === 2 ? "var(--ink-muted)" : "var(--ink-soft)",
            lineHeight: 1.65,
            fontStyle: lineIdx === 2 ? "italic" : "normal",
          }}>
            {current}<span className="cursor-blink" />
          </p>
        )}
      </div>

      {/* CTA */}
      <AnimatePresence>
        {showBtn && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            style={{ zIndex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: "1rem" }}
          >
            <div className="divider" />
            <button className="btn btn-ink" onClick={onNext}>
              Read on →
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom ink mark */}
      <svg
        aria-hidden="true"
        style={{ position: "absolute", bottom: "2rem", right: "2.5rem", opacity: 0.1, zIndex: 0 }}
        width="48" height="48" viewBox="0 0 48 48"
      >
        <path d="M24 4 C10 14, 6 28, 16 38 C22 44, 30 44, 36 38 C46 28, 42 14, 24 4Z"
          fill="var(--gold)" />
      </svg>
    </section>
  );
}