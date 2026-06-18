import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";
 
const API = import.meta.env.VITE_API_URL || "http://localhost:5000";
 
const LABELS = ["", "not really", "somewhat", "fair enough", "pretty good", "definitely"];
 
const RESPONSES = {
  1: { title: "noted.",         sub: "The file stays open. Honest feedback matters." },
  2: { title: "fair.",          sub: "Somewhere between a shrug and a nod. Noted." },
  3: { title: "fair enough.",   sub: "The middle is a real answer. Thank you." },
  4: { title: "that means something.", sub: "A 4 from someone who thinks about it — appreciated." },
  5: { title: "that means a lot.", sub: "Case unresolved. But this helps." },
};
 
function StarIcon({ filled }) {
  return (
    <svg viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.5">
      <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
    </svg>
  );
}
 
export default function RatingSection() {
  const [hover,     setHover]     = useState(0);
  const [rating,    setRating]    = useState(0);
  const [note,      setNote]      = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading,   setLoading]   = useState(false);
  const [error,     setError]     = useState("");
 
  const getSessionId = () => {
    let id = localStorage.getItem("sessionId");
    if (!id) { id = Math.random().toString(36).slice(2) + Date.now(); localStorage.setItem("sessionId", id); }
    return id;
  };
 
  const handleSubmit = async () => {
    if (!rating) { setError("Pick a rating first."); return; }
    try {
      setLoading(true); setError("");
      await axios.post(`${API}/api/ratings`, { rating, sessionId: getSessionId(), note });
      setSubmitted(true);
    } catch {
      setError("Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  };
 
  const active = hover || rating;
 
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
          <span className="file-number">FILE — 005</span>
          <span>FINAL VERDICT</span>
        </div>
        <h2 className="page-title">If You Had to Rate It</h2>
        <div className="divider" />
        <p className="page-sub">One honest answer. That's all.</p>
      </motion.div>
 
      <AnimatePresence mode="wait">
        {!submitted ? (
          <motion.div
            key="form"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.7 }}
            style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "2rem", width: "100%", maxWidth: "420px" }}
          >
            {/* Stars */}
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "0.8rem" }}>
              <div className="stars">
                {[1,2,3,4,5].map((n) => (
                  <button
                    key={n}
                    className={`star-btn${n <= (hover || rating) ? " is-filled" : ""}`}
                    onMouseEnter={() => setHover(n)}
                    onMouseLeave={() => setHover(0)}
                    onClick={() => setRating(n)}
                    aria-label={`Rate ${n} out of 5`}
                  >
                    <StarIcon filled={n <= (hover || rating)} />
                  </button>
                ))}
              </div>
              <AnimatePresence mode="wait">
                {active > 0 && (
                  <motion.p
                    key={active}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    style={{
                      fontFamily: "'Courier Prime', monospace", fontSize: "0.72rem",
                      letterSpacing: "0.1em", color: "var(--gold)", textTransform: "uppercase",
                    }}
                  >
                    {LABELS[active]}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
 
            {/* Optional note */}
            <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: "0.4rem" }}>
              <label style={{
                fontFamily: "'Courier Prime', monospace", fontSize: "0.68rem",
                color: "var(--muted-dim)", letterSpacing: "0.1em", textTransform: "uppercase",
              }}>
                Leave a note (optional)
              </label>
              <textarea
                className="verdict-textarea"
                placeholder="Anything you want to say..."
                value={note}
                onChange={(e) => setNote(e.target.value)}
                rows={3}
              />
            </div>
 
            {error && (
              <p style={{ fontFamily: "'Courier Prime', monospace", fontSize: "0.78rem", color: "var(--red)" }}>
                {error}
              </p>
            )}
 
            <button
              className="btn btn-gold"
              onClick={handleSubmit}
              disabled={loading || !rating}
            >
              {loading ? "submitting..." : "Submit verdict"}
            </button>
          </motion.div>
        ) : (
          <motion.div
            key="result"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9 }}
            style={{
              display: "flex", flexDirection: "column", alignItems: "center",
              gap: "1.2rem", textAlign: "center",
            }}
          >
            {/* Seal SVG */}
            <svg viewBox="0 0 100 100" className="seal" aria-hidden="true">
              <circle cx="50" cy="50" r="44" fill="none" stroke="currentColor" strokeWidth="2" />
              <circle cx="50" cy="50" r="38" fill="none" stroke="currentColor" strokeWidth="0.8" strokeDasharray="4 3" />
              {Array.from({ length: 12 }, (_, i) => {
                const a = (i / 12) * Math.PI * 2;
                return (
                  <line
                    key={i}
                    x1={50 + 38 * Math.cos(a)} y1={50 + 38 * Math.sin(a)}
                    x2={50 + 44 * Math.cos(a)} y2={50 + 44 * Math.sin(a)}
                    stroke="currentColor" strokeWidth="1.5"
                  />
                );
              })}
              <text x="50" y="46" textAnchor="middle" fontFamily="'Special Elite', monospace" fontSize="8" fill="currentColor" letterSpacing="1">
                VERDICT
              </text>
              <text x="50" y="58" textAnchor="middle" fontFamily="'Special Elite', monospace" fontSize="14" fill="currentColor">
                {rating}/5
              </text>
            </svg>
 
            <p style={{ fontFamily: "'Special Elite', monospace", fontSize: "1.5rem", color: "#c8bfb0" }}>
              {RESPONSES[rating].title}
            </p>
            <p style={{ fontFamily: "'EB Garamond', serif", fontStyle: "italic", color: "var(--muted)", fontSize: "1.05rem" }}>
              {RESPONSES[rating].sub}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}