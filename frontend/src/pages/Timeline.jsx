import { motion } from "framer-motion";

const ENTRIES = [
  {
    time:  "11:47 pm",
    day:   "a tuesday",
    entry: "Stumbled onto one video. Then another. Then it was 1 AM and I didn't even notice.",
  },
  {
    time:  "3:14 am",
    day:   "can't remember which day",
    entry: "Watched the same one again. Not because I forgot — I just wanted to.",
  },
  {
    time:  "during lunch",
    day:   "a weekday",
    entry: "Had fifteen minutes. Spent all of them here. No regrets.",
  },
  {
    time:  "2:30 pm",
    day:   "was supposed to study",
    entry: "I told myself just one. There's no such thing as just one.",
  },
  {
    time:  "early morning",
    day:   "couldn't sleep",
    entry: "Your voice in the background felt like company. That's the only way I know how to describe it.",
  },
];

export default function Timeline() {
  return (
    <section className="page page-light">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "0.6rem" }}
      >
        <div className="eyebrow">
          <span className="eyebrow-line" />
          a rough timeline
          <span className="eyebrow-line" />
        </div>
        <h2 className="section-title">How it <em>kept happening.</em></h2>
        <p className="section-sub">These are approximate. The feeling was exact.</p>
      </motion.div>

      {/* Timeline entries */}
      <div style={{ width: "100%", maxWidth: "560px", position: "relative" }}>
        {/* Vertical line */}
        <div style={{
          position: "absolute", left: "118px", top: 0, bottom: 0,
          width: "1px", background: "var(--line-strong)",
        }} />

        {ENTRIES.map((entry, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, delay: i * 0.15 }}
            style={{
              display: "flex", gap: "2rem",
              marginBottom: i < ENTRIES.length - 1 ? "2.2rem" : 0,
              alignItems: "flex-start",
            }}
          >
            {/* Time column */}
            <div style={{ width: "102px", flexShrink: 0, textAlign: "right", paddingTop: "0.15rem" }}>
              <div style={{
                fontFamily: "var(--font-mono)", fontSize: "0.7rem",
                color: "var(--gold)", letterSpacing: "0.06em",
              }}>
                {entry.time}
              </div>
              <div style={{
                fontFamily: "var(--font-mono)", fontSize: "0.6rem",
                color: "var(--ink-faint)", letterSpacing: "0.04em",
                marginTop: "0.2rem",
              }}>
                {entry.day}
              </div>
            </div>

            {/* Dot on the line */}
            <div style={{
              width: "8px", height: "8px", borderRadius: "50%",
              background: i === 0 ? "var(--gold)" : "var(--bg)",
              border: "1.5px solid var(--gold)",
              flexShrink: 0, marginTop: "0.25rem", marginLeft: "-4px",
              position: "relative", zIndex: 1,
            }} />

            {/* Entry text */}
            <p style={{
              fontFamily: "var(--font-body)", fontStyle: "italic",
              color: "var(--ink-soft)", fontSize: "1rem", lineHeight: 1.7,
              paddingTop: "0.05rem",
            }}>
              {entry.entry}
            </p>
          </motion.div>
        ))}
      </div>

      {/* End marker */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.5 }}
        style={{
          fontFamily: "var(--font-mono)", fontSize: "0.65rem",
          color: "var(--ink-faint)", letterSpacing: "0.12em",
          textTransform: "uppercase",
        }}
      >
        — still ongoing —
      </motion.div>
    </section>
  );
}