import { useState, useEffect, useRef } from "react";
import Landing from "./pages/Landing";
import Observations from "./pages/Observations";
import Timeline from "./pages/Timeline";
import Thoughts from "./pages/Thoughts";
import Verdict from "./pages/Verdict";
import Letter from "./pages/Letter";

const SECTIONS = [
  { id: "landing",      label: "Opening"      },
  { id: "observations", label: "Observations" },
  { id: "timeline",     label: "Timeline"     },
  { id: "thoughts",     label: "Thoughts"     },
  { id: "verdict",      label: "Verdict"      },
  { id: "letter",       label: "Letter"       },
];

export default function App() {
  const [active,   setActive]   = useState(0);
  const [progress, setProgress] = useState(0);
  const refs = useRef([]);

  useEffect(() => {
    const obs = refs.current.map((el, i) => {
      if (!el) return null;
      const o = new IntersectionObserver(
        ([e]) => { if (e.isIntersecting) setActive(i); },
        { threshold: 0.5 }
      );
      o.observe(el);
      return o;
    });
    const onScroll = () => {
      const total = document.body.scrollHeight - window.innerHeight;
      setProgress(total > 0 ? (window.scrollY / total) * 100 : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      obs.forEach((o) => o && o.disconnect());
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const scrollTo = (i) => refs.current[i]?.scrollIntoView({ behavior: "smooth" });

  return (
    <div>
      {/* Progress */}
      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${progress}%` }} />
      </div>

      {/* Side nav dots */}
      <nav className="side-nav" aria-label="Sections">
        {SECTIONS.map((s, i) => (
          <div
            key={s.id}
            className={`nav-dot-wrap${active === i ? " active" : ""}`}
            onClick={() => scrollTo(i)}
            role="button"
            aria-label={s.label}
            tabIndex={0}
          >
            <div className="nav-dot" />
            <span className="nav-label">{s.label}</span>
          </div>
        ))}
      </nav>

      {/* Prev / Next */}
      <div className="page-controls">
        <button
          className="page-ctrl"
          onClick={() => scrollTo(Math.max(0, active - 1))}
          style={{ visibility: active === 0 ? "hidden" : "visible" }}
        >
          ← prev
        </button>
        <button
          className="page-ctrl"
          onClick={() => scrollTo(Math.min(SECTIONS.length - 1, active + 1))}
          style={{ visibility: active === SECTIONS.length - 1 ? "hidden" : "visible" }}
        >
          next →
        </button>
      </div>

      <main>
        {[Landing, Observations, Timeline, Thoughts, Verdict, Letter].map((Comp, i) => (
          <div key={i} ref={(el) => (refs.current[i] = el)}>
            <Comp onNext={() => scrollTo(i + 1)} />
          </div>
        ))}
      </main>
    </div>
  );
}