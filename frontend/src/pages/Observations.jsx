import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const NOTES = [
  {
    tag:    "noticed — #01",
    text:   "You make ordinary moments feel like they were worth documenting. A cup of tea, a traffic jam, a bad day. Somehow it all lands.",
    rotate: "-2.5deg",
    color:  "#fdf8ec",
  },
  {
    tag:    "noticed — #02",
    text:   "There's something about the way you talk to your camera like it's a person sitting across from you. It doesn't feel like content. It feels like a conversation.",
    rotate: "1.8deg",
    color:  "#fef9f0",
  },
  {
    tag:    "noticed — #03",
    text:   "You laugh before the punchline lands. Every time. And somehow that's the best part.",
    rotate: "-1.2deg",
    color:  "#fdf8ec",
  },
  {
    tag:    "noticed — #04",
    text:   "I've rewatched the same video three times. Different days, same video. I still don't fully know why.",
    rotate: "2.3deg",
    color:  "#fffbf2",
  },
  {
    tag:    "noticed — #05",
    text:   "The way you show up even on days when it's obvious you didn't want to. That feels more honest than most things I've seen.",
    rotate: "-1.8deg",
    color:  "#fdf8ec",
  },
  {
    tag:    "noticed — #06",
    text:   "Your silence in videos is never awkward. It just feels like you're actually thinking, not performing.",
    rotate: "1.1deg",
    color:  "#fef9f0",
  },
];

export default function Observations() {
  const [expanded, setExpanded] = useState(null);

  return (
    <section className="page page-soft">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "0.6rem" }}
      >
        <div className="eyebrow">
          <span className="eyebrow-line" />
          things i noticed
          <span className="eyebrow-line" />
        </div>
        <h2 className="section-title">Small things.<br /><em>Significant things.</em></h2>
        <p className="section-sub">Collected over time. In no particular order.</p>
      </motion.div>

      {/* Sticky notes grid */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
        gap: "1.5rem",
        width: "100%", maxWidth: "780px",
      }}>
        {NOTES.map((note, i) => (
          <motion.div
            key={i}
            className="paper-card sticky"
            initial={{ opacity: 0, y: 20, rotate: note.rotate }}
            whileInView={{ opacity: 1, y: 0, rotate: note.rotate }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            style={{ background: note.color, transform: `rotate(${note.rotate})` }}
            onClick={() => setExpanded(expanded === i ? null : i)}
          >
            <span className="sticky-tag">{note.tag}</span>
            <p className="sticky-text">{note.text}</p>
            <div className="sticky-fold" />
          </motion.div>
        ))}
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.4 }}
        style={{
          fontFamily: "var(--font-mono)", fontSize: "0.65rem",
          color: "var(--ink-faint)", letterSpacing: "0.1em", textTransform: "uppercase",
        }}
      >
        and probably more i haven't written down yet
      </motion.p>
    </section>
  );
}