import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000";

const LABELS   = ["", "not really", "it's okay", "genuinely good", "really good", "honestly, yes"];
const RESPONSE = {
  1: { title: "Noted.",                sub: "Honesty is its own kind of respect." },
  2: { title: "Fair enough.",          sub: "A 2 from someone who paid attention still means something." },
  3: { title: "That's something.",     sub: "A middle answer given sincerely is worth more than an easy five." },
  4: { title: "That means something.", sub: "A 4 from someone who thought about it — genuinely appreciated." },
  5: { title: "That means a lot.",     sub: "I don't know why you're here, but I'm glad you were." },
};

function Star({ filled }) {
  return (
    <svg viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.5">
      <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
    </svg>
  );
}

function WaxSeal({ rating }) {
  return (
    <svg viewBox="0 0 100 100" width="90" height="90" className="wax-seal" aria-hidden="true">
      <circle cx="50" cy="50" r="42" fill="#8b2e2e" opacity="0.12" />
      <circle cx="50" cy="50" r="36" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="50" cy="50" r="30" fill="none" stroke="currentColor" strokeWidth="0.6" strokeDasharray="3 3" />
      {Array.from({ length: 10 }, (_, i) => {
        const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
        return (
          <line key={i}
            x1={50 + 30 * Math.cos(a)} y1={50 + 30 * Math.sin(a)}
            x2={50 + 36 * Math.cos(a)} y2={50 + 36 * Math.sin(a)}
            stroke="currentColor" strokeWidth="1.2"
          />
        );
      })}
      <text x="50" y="44" textAnchor="middle"
        fontFamily="'DM Serif Display', serif" fontSize="9"
        fill="currentColor" letterSpacing="0.5"
      >VERDICT</text>
      <text x="50" y="62" textAnchor="middle"
        fontFamily="'DM Serif Display', serif" fontSize="20"
        fill="currentColor"
      >{rating}/5</text>
    </svg>
  );
}

export default function Verdict() {
  const [hover,     setHover]     = useState(0);
  const [rating,    setRating]    = useState(0);
  const [note,      setNote]      = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading,   setLoading]   = useState(false);
  const [error,     setError]     = useState("");

  const sessionId = () => {
    let id = localStorage.getItem("sid");
    if (!id) { id = Math.random().toString(36).slice(2) + Date.now(); localStorage.setItem("sid", id); }
    return id;
  };

  const submit = async () => {
    if (!rating) { setError("Pick a rating first."); return; }
    try {
      setLoading(true); setError("");
      await axios.post(`${API}/api/ratings`, { rating, sessionId: sessionId(), note });
      setSubmitted(true);
    } catch { setError("Something went wrong. Try again."); }
    finally   { setLoading(false); }
  };

  const active = hover || rating;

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
          if you had to say it
          <span className="eyebrow-line" />
        </div>
        <h2 className="section-title">One honest <em>answer.</em></h2>
        <p className="section-sub">No pressure. Just what you actually think.</p>
      </motion.div>

      <AnimatePresence mode="wait">
        {!submitted ? (
          <motion.div
            key="form"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7 }}
            style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "2rem", width: "100%", maxWidth: "400px" }}
          >
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "0.7rem" }}>
              <div className="stars">
                {[1,2,3,4,5].map((n) => (
                  <button
                    key={n}
                    className={`star-btn${n <= active ? " filled" : ""}`}
                    onMouseEnter={() => setHover(n)}
                    onMouseLeave={() => setHover(0)}
                    onClick={() => setRating(n)}
                    aria-label={`${n} out of 5`}
                  >
                    <Star filled={n <= active} />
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
                      fontFamily: "var(--font-mono)", fontSize: "0.7rem",
                      letterSpacing: "0.1em", color: "var(--gold)",
                      textTransform: "uppercase",
                    }}
                  >
                    {LABELS[active]}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>

            <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: "0.4rem" }}>
              <label style={{
                fontFamily: "var(--font-mono)", fontSize: "0.65rem",
                color: "var(--ink-faint)", letterSpacing: "0.1em", textTransform: "uppercase",
              }}>
                Leave a note — optional
              </label>
              <textarea
                className="ink-input ink-textarea"
                placeholder="Anything you want to say..."
                value={note}
                onChange={(e) => setNote(e.target.value)}
                rows={3}
              />
            </div>

            {error && (
              <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.75rem", color: "var(--red)" }}>
                {error}
              </p>
            )}

            <button className="btn btn-ink" onClick={submit} disabled={loading || !rating}>
              {loading ? "sending..." : "Submit"}
            </button>
          </motion.div>
        ) : (
          <motion.div
            key="done"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9 }}
            style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "1.2rem", textAlign: "center" }}
          >
            <WaxSeal rating={rating} />
            <p style={{ fontFamily: "var(--font-display)", fontSize: "1.5rem", color: "var(--ink)" }}>
              {RESPONSE[rating].title}
            </p>
            <p style={{ fontFamily: "var(--font-body)", fontStyle: "italic", color: "var(--ink-muted)", fontSize: "1.05rem" }}>
              {RESPONSE[rating].sub}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}