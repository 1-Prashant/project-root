import { motion } from "framer-motion";

const LINES = [
  { text: "I still don't know why.",       cls: "big",    delay: 0    },
  { text: "But whenever your content shows up, I watch it.", cls: "medium", delay: 0.9  },
  { text: "And maybe that's reason enough.",                 cls: "medium", delay: 1.9  },
];

export default function FinalSection() {
  return (
    <section className="page" style={{ gap: "2.8rem" }}>
      {/* Eyebrow */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="page-eyebrow"
      >
        <span className="file-number">FILE — 006</span>
        <span>CASE CLOSED</span>
      </motion.div>

      {/* Text lines */}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "1.6rem" }}>
        {LINES.map((line, i) => (
          <motion.p
            key={i}
            className={`final-line ${line.cls}`}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: line.delay }}
          >
            {line.text}
          </motion.p>
        ))}
      </div>

      {/* Divider */}
      <motion.div
        className="divider"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 2.8 }}
        style={{ transformOrigin: "center" }}
      />

      {/* Closing stamp */}
      <motion.div
        initial={{ opacity: 0, rotate: -8, scale: 0.85 }}
        whileInView={{ opacity: 1, rotate: -5, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, delay: 3.2, type: "spring", stiffness: 120 }}
        className="stamp"
      >
        Case: Unsolved
      </motion.div>

      {/* Final mono line */}
      <motion.p
        className="final-line small"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 3.8 }}
      >
        — end of file —
      </motion.p>

      {/* Corner ornament */}
      <svg
        aria-hidden="true"
        style={{ position: "absolute", bottom: "2rem", right: "2rem", opacity: 0.08 }}
        width="60" height="60" viewBox="0 0 60 60"
      >
        <circle cx="30" cy="30" r="28" fill="none" stroke="#c9a227" strokeWidth="1" />
        <circle cx="30" cy="30" r="20" fill="none" stroke="#c9a227" strokeWidth="0.5" />
        <line x1="30" y1="2"  x2="30" y2="10" stroke="#c9a227" strokeWidth="1.5" />
        <line x1="30" y1="50" x2="30" y2="58" stroke="#c9a227" strokeWidth="1.5" />
        <line x1="2"  y1="30" x2="10" y2="30" stroke="#c9a227" strokeWidth="1.5" />
        <line x1="50" y1="30" x2="58" y2="30" stroke="#c9a227" strokeWidth="1.5" />
      </svg>
    </section>
  );
}