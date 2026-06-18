import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const cards = [
  "Maybe your honesty.",
  "Maybe your style.",
  "Maybe your energy.",
  "Or maybe nothing at all.",
];

function shuffle(arr) {
  return [...arr].sort(() => Math.random() - 0.5);
}

export default function FloatingCards() {
  const [visibleCards, setVisibleCards] = useState([]);
  const [started, setStarted] = useState(false);

  const handleStart = () => {
    setStarted(true);
    const shuffled = shuffle(cards);
    shuffled.forEach((card, i) => {
      setTimeout(() => {
        setVisibleCards((prev) => [...prev, card]);
      }, i * 400);
    });
  };

  return (
    <section
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "2rem",
        gap: "2rem",
      }}
    >
      <motion.h2
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
        style={{
          fontSize: "1.2rem",
          color: "#555",
          letterSpacing: "0.15em",
          textTransform: "uppercase",
        }}
      >
        possible reasons
      </motion.h2>

      {!started && (
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={handleStart}
          style={{
            padding: "0.8rem 2rem",
            background: "transparent",
            border: "1px solid #555",
            color: "#ccc",
            fontSize: "1rem",
            cursor: "pointer",
            letterSpacing: "0.1em",
          }}
          onMouseEnter={(e) => {
            e.target.style.borderColor = "#fff";
            e.target.style.color = "#fff";
          }}
          onMouseLeave={(e) => {
            e.target.style.borderColor = "#555";
            e.target.style.color = "#ccc";
          }}
        >
          show me
        </motion.button>
      )}

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "1.5rem",
          justifyContent: "center",
          maxWidth: "700px",
        }}
      >
        <AnimatePresence>
          {visibleCards.map((card, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30, rotate: Math.random() * 10 - 5 }}
              animate={{ opacity: 1, y: 0, rotate: Math.random() * 6 - 3 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              style={{
                padding: "1.5rem 2rem",
                border: "1px solid #333",
                color: "#ddd",
                fontSize: "1.1rem",
                fontStyle: "italic",
                background: "#0a0a0a",
                minWidth: "200px",
                textAlign: "center",
                boxShadow: "0 0 20px rgba(255,255,255,0.03)",
              }}
            >
              {card}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </section>
  );
}