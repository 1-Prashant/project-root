import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

const BASE_WORDS = [
  { text: "genuine",     size: 22, color: "#1e1a16" },
  { text: "unhurried",   size: 17, color: "#9a7a1a" },
  { text: "present",     size: 20, color: "#1e1a16" },
  { text: "warm",        size: 18, color: "#8b2e2e" },
  { text: "unfiltered",  size: 16, color: "#9a7a1a" },
  { text: "familiar",    size: 21, color: "#1e1a16" },
  { text: "honest",      size: 24, color: "#8b2e2e" },
  { text: "easy",        size: 16, color: "#7a7268" },
  { text: "real",        size: 28, color: "#1e1a16" },
  { text: "comforting",  size: 18, color: "#9a7a1a" },
  { text: "unexpected",  size: 15, color: "#7a7268" },
  { text: "itself",      size: 17, color: "#1e1a16" },
];

export default function Thoughts() {
  const canvasRef = useRef(null);
  const wordObjs  = useRef([]);
  const mouse     = useRef({ x: -999, y: -999 });
  const rafRef    = useRef(null);
  const [words,   setWords]  = useState(BASE_WORDS);
  const [input,   setInput]  = useState("");

  const initWords = (list, canvas) => {
    wordObjs.current = list.map((w) => ({
      ...w,
      x:      Math.random() * (canvas.width  - 40) + 20,
      y:      Math.random() * (canvas.height - 40) + 20,
      vx:     (Math.random() - 0.5) * 0.3,
      vy:     (Math.random() - 0.5) * 0.3,
      phase:  Math.random() * Math.PI * 2,
      opacity: 0.55 + Math.random() * 0.35,
    }));
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx    = canvas.getContext("2d");

    const resize = () => {
      canvas.width  = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
      initWords(words, canvas);
    };
    resize();
    window.addEventListener("resize", resize);

    const draw = (t) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      /* subtle horizontal rules */
      ctx.strokeStyle = "rgba(30,26,22,0.04)";
      ctx.lineWidth   = 0.5;
      for (let y = 40; y < canvas.height; y += 38) {
        ctx.beginPath(); ctx.moveTo(20, y); ctx.lineTo(canvas.width - 20, y); ctx.stroke();
      }

      wordObjs.current.forEach((w) => {
        w.x += w.vx; w.y += w.vy;
        if (w.x < 10 || w.x > canvas.width  - 10) w.vx *= -1;
        if (w.y < 14 || w.y > canvas.height - 10)  w.vy *= -1;

        const dx   = w.x - mouse.current.x;
        const dy   = w.y - mouse.current.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const near = dist < 80;

        if (near) {
          const f = (80 - dist) / 80;
          w.vx += (dx / dist) * f * 0.35;
          w.vy += (dy / dist) * f * 0.35;
          const spd = Math.sqrt(w.vx * w.vx + w.vy * w.vy);
          if (spd > 2.2) { w.vx = (w.vx / spd) * 2.2; w.vy = (w.vy / spd) * 2.2; }
        } else {
          w.vx *= 0.997; w.vy *= 0.997;
        }

        const pulse = 0.07 * Math.sin(t * 0.0008 + w.phase);
        const alpha = near ? 0.92 : w.opacity + pulse;
        const fsize = near ? w.size * 1.2 : w.size;

        ctx.globalAlpha = alpha;
        ctx.font        = `${near ? "500" : "400"} ${fsize}px 'Lora', serif`;
        ctx.fillStyle   = near ? "#1e1a16" : w.color;
        ctx.fillText(w.text, w.x, w.y);
        ctx.globalAlpha = 1;
      });

      rafRef.current = requestAnimationFrame(draw);
    };
    rafRef.current = requestAnimationFrame(draw);

    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      const cx = e.touches ? e.touches[0].clientX : e.clientX;
      const cy = e.touches ? e.touches[0].clientY : e.clientY;
      mouse.current = { x: cx - rect.left, y: cy - rect.top };
    };
    const onLeave = () => { mouse.current = { x: -999, y: -999 }; };

    canvas.addEventListener("mousemove",  onMove);
    canvas.addEventListener("touchmove",  onMove, { passive: true });
    canvas.addEventListener("mouseleave", onLeave);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", resize);
    };
  }, [words]);

  const addWord = () => {
    const t = input.trim().toLowerCase();
    if (!t || t.length > 20) return;
    const colors = ["#1e1a16", "#9a7a1a", "#8b2e2e", "#7a7268"];
    setWords((p) => [...p, {
      text:  t,
      size:  16 + Math.floor(Math.random() * 10),
      color: colors[Math.floor(Math.random() * colors.length)],
    }]);
    setInput("");
  };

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
          what i think, after watching
          <span className="eyebrow-line" />
        </div>
        <h2 className="section-title">Words that <em>come to mind.</em></h2>
        <p className="section-sub">
          Not analysis. Just whatever surfaces after watching.
          Move your cursor through — add your own below.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        style={{ width: "100%", maxWidth: "680px" }}
      >
        <canvas ref={canvasRef} className="thought-canvas" />
        <div style={{ display: "flex", gap: "0.5rem", marginTop: "0.7rem" }}>
          <input
            className="ink-input"
            style={{ flex: 1 }}
            placeholder="Add a word that comes to mind..."
            value={input}
            maxLength={20}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addWord()}
          />
          <button className="btn btn-ink" onClick={addWord}>Add</button>
        </div>
        <p style={{
          fontFamily: "var(--font-mono)", fontSize: "0.6rem",
          color: "var(--ink-faint)", letterSpacing: "0.08em",
          marginTop: "0.4rem",
        }}>
          {words.length} words — hover to move them
        </p>
      </motion.div>
    </section>
  );
}