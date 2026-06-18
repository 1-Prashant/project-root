import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
 
const DEFAULT_WORDS = [
  { text: "funny",      size: 22, color: "#c9a227" },
  { text: "relatable",  size: 18, color: "#c8bfb0" },
  { text: "comforting", size: 20, color: "#c9a227" },
  { text: "chaotic",    size: 16, color: "#a4393b" },
  { text: "creative",   size: 22, color: "#c8bfb0" },
  { text: "unexpected", size: 15, color: "#c9a227" },
  { text: "honest",     size: 20, color: "#c8bfb0" },
  { text: "real",       size: 26, color: "#c9a227" },
  { text: "warm",       size: 17, color: "#a4393b" },
  { text: "random",     size: 19, color: "#c8bfb0" },
  { text: "genuine",    size: 21, color: "#c9a227" },
  { text: "vivid",      size: 16, color: "#c8bfb0" },
];
 
export default function MemoryCloud() {
  const canvasRef    = useRef(null);
  const wordObjs     = useRef([]);
  const mouse        = useRef({ x: -999, y: -999 });
  const rafRef       = useRef(null);
  const [input, setInput] = useState("");
  const [words, setWords] = useState(DEFAULT_WORDS);
 
  const initWords = (list, canvas) => {
    wordObjs.current = list.map((w) => ({
      ...w,
      x:       Math.random() * canvas.width,
      y:       Math.random() * canvas.height,
      vx:      (Math.random() - 0.5) * 0.35,
      vy:      (Math.random() - 0.5) * 0.35,
      opacity: 0.35 + Math.random() * 0.45,
      phase:   Math.random() * Math.PI * 2,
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
      wordObjs.current.forEach((w) => {
        w.x += w.vx;
        w.y += w.vy;
        if (w.x < 20  || w.x > canvas.width  - 20)  w.vx *= -1;
        if (w.y < 20  || w.y > canvas.height - 20)   w.vy *= -1;
 
        const dx   = w.x - mouse.current.x;
        const dy   = w.y - mouse.current.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const near = dist < 90;
 
        if (near) {
          const force = (90 - dist) / 90;
          w.vx += (dx / dist) * force * 0.4;
          w.vy += (dy / dist) * force * 0.4;
          const maxSpeed = 2.5;
          const spd = Math.sqrt(w.vx * w.vx + w.vy * w.vy);
          if (spd > maxSpeed) { w.vx = (w.vx / spd) * maxSpeed; w.vy = (w.vy / spd) * maxSpeed; }
        } else {
          w.vx *= 0.995; w.vy *= 0.995;
        }
 
        const pulse  = 0.08 * Math.sin(t * 0.001 + w.phase);
        const alpha  = near ? Math.min(1, w.opacity + 0.45) : w.opacity + pulse;
        const fsize  = near ? w.size * 1.25 : w.size;
 
        ctx.font         = `${near ? "500" : "400"} ${fsize}px 'EB Garamond', serif`;
        ctx.fillStyle    = near ? "#f0ead8" : w.color;
        ctx.globalAlpha  = alpha;
        ctx.fillText(w.text, w.x, w.y);
        ctx.globalAlpha  = 1;
      });
      rafRef.current = requestAnimationFrame(draw);
    };
    rafRef.current = requestAnimationFrame(draw);
 
    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches ? e.touches[0].clientY : e.clientY;
      mouse.current = { x: clientX - rect.left, y: clientY - rect.top };
    };
    const onLeave = () => { mouse.current = { x: -999, y: -999 }; };
 
    canvas.addEventListener("mousemove", onMove);
    canvas.addEventListener("touchmove",  onMove, { passive: true });
    canvas.addEventListener("mouseleave", onLeave);
 
    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("mousemove", onMove);
      canvas.removeEventListener("touchmove",  onMove);
      canvas.removeEventListener("mouseleave", onLeave);
    };
  }, [words]);
 
  const addWord = () => {
    const trimmed = input.trim().toLowerCase();
    if (!trimmed || trimmed.length > 20) return;
    const newWord = {
      text:  trimmed,
      size:  16 + Math.floor(Math.random() * 10),
      color: ["#c9a227", "#c8bfb0", "#a4393b"][Math.floor(Math.random() * 3)],
    };
    setWords((p) => [...p, newWord]);
    setInput("");
  };
 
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
          <span className="file-number">FILE — 004</span>
          <span>MEMORY CLOUD</span>
        </div>
        <h2 className="page-title">Words That Come to Mind</h2>
        <div className="divider" />
        <p className="page-sub">Move your cursor through the cloud. Add your own word below.</p>
      </motion.div>
 
      <motion.div
        className="cloud-canvas-wrap"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        <canvas ref={canvasRef} className="cloud-canvas" aria-label="Interactive word cloud" />
        <div className="cloud-form">
          <input
            className="cloud-input"
            placeholder="Add a word..."
            value={input}
            maxLength={20}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addWord()}
          />
          <button className="btn" onClick={addWord} style={{ whiteSpace: "nowrap" }}>
            Add →
          </button>
        </div>
        <p style={{
          fontFamily: "'Courier Prime', monospace", fontSize: "0.62rem",
          color: "var(--muted-dim)", letterSpacing: "0.1em", textTransform: "uppercase",
          marginTop: "0.4rem",
        }}>
          {words.length} words in the cloud
        </p>
      </motion.div>
    </section>
  );
}
 