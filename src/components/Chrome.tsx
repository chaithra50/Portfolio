import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { ArrowUp, Menu, Moon, Sun, X } from "lucide-react";

export function Loader() {
  const [on, setOn] = useState(true);
  useEffect(() => { const t = setTimeout(() => setOn(false), 900); return () => clearTimeout(t); }, []);
  return (
    <AnimatePresence>
      {on && (
        <motion.div exit={{ opacity: 0 }} transition={{ duration: 0.4 }} className="fixed inset-0 z-[100] grid place-items-center bg-bg" role="status" aria-label="Loading">
          <motion.div animate={{ scale: [1, 1.08, 1] }} transition={{ repeat: Infinity, duration: 1 }} className="font-display text-5xl font-extrabold grad">CBH</motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const x = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  return <motion.div style={{ scaleX: x }} className="fixed left-0 top-0 z-[90] h-[3px] w-full origin-left" aria-hidden>
    <div className="h-full w-full" style={{ background: "linear-gradient(90deg,var(--b),var(--a))" }} /></motion.div>;
}

export function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!window.matchMedia("(hover:hover) and (pointer:fine)").matches) return;
    document.body.classList.add("cur");
    const el = ref.current!; el.style.display = "block";
    let x = 0, y = 0, cx = 0, cy = 0, raf = 0;
    const mv = (e: MouseEvent) => { x = e.clientX; y = e.clientY; const hot = (e.target as HTMLElement).closest("a,button,input,textarea,[role=button]"); el.style.width = el.style.height = hot ? "44px" : "22px"; };
    const loop = () => { cx += (x - cx) * 0.2; cy += (y - cy) * 0.2; el.style.transform = `translate(${cx}px,${cy}px) translate(-50%,-50%)`; raf = requestAnimationFrame(loop); };
    window.addEventListener("mousemove", mv); loop();
    return () => { window.removeEventListener("mousemove", mv); cancelAnimationFrame(raf); document.body.classList.remove("cur"); };
  }, []);
  return <div ref={ref} aria-hidden className="pointer-events-none fixed left-0 top-0 z-[95] hidden rounded-full border-2 border-cyan transition-[width,height] duration-200" style={{ width: 22, height: 22 }} />;
}

export function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => { const f = () => setShow(window.scrollY > 600); window.addEventListener("scroll", f, { passive: true }); return () => window.removeEventListener("scroll", f); }, []);
  return <AnimatePresence>{show && (
    <motion.button initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top" className="btn-p fixed bottom-6 right-6 z-40 !p-3"><ArrowUp size={18} /></motion.button>)}</AnimatePresence>;
}

export function Particles() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion:reduce)").matches) return;
    const c = ref.current!, g = c.getContext("2d")!; let w = 0, h = 0, raf = 0;
    const size = () => { w = c.width = c.offsetWidth; h = c.height = c.offsetHeight; };
    size(); window.addEventListener("resize", size);
    const n = Math.min(55, Math.floor(window.innerWidth / 25));
    const p = Array.from({ length: n }, () => ({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - 0.5) * 0.4, vy: (Math.random() - 0.5) * 0.4 }));
    const mouse = { x: -999, y: -999 };
    const mm = (e: MouseEvent) => { const r = c.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; };
    window.addEventListener("mousemove", mm);
    const draw = () => {
      g.clearRect(0, 0, w, h);
      const col = getComputedStyle(document.documentElement).getPropertyValue("--a").trim();
      g.fillStyle = col; g.strokeStyle = col;
      p.forEach((a, i) => {
        a.x += a.vx; a.y += a.vy; if (a.x < 0 || a.x > w) a.vx *= -1; if (a.y < 0 || a.y > h) a.vy *= -1;
        g.globalAlpha = 0.6; g.beginPath(); g.arc(a.x, a.y, 1.6, 0, 6.3); g.fill();
        for (let j = i + 1; j < p.length; j++) { const b = p[j], d = Math.hypot(a.x - b.x, a.y - b.y); if (d < 120) { g.globalAlpha = (1 - d / 120) * 0.25; g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(b.x, b.y); g.stroke(); } }
        const dm = Math.hypot(a.x - mouse.x, a.y - mouse.y); if (dm < 150) { g.globalAlpha = 0.4; g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(mouse.x, mouse.y); g.stroke(); }
      });
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", size); window.removeEventListener("mousemove", mm); };
  }, []);
  return <canvas ref={ref} aria-hidden className="absolute inset-0 h-full w-full opacity-70" />;
}

const nav = [["About", "about"], ["Skills", "skills"], ["Projects", "projects"], ["Credentials", "credentials"], ["GitHub", "github"], ["Contact", "contact"]];

export function Nav() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(document.documentElement.dataset.theme !== "light");
  const toggle = () => { const t = dark ? "light" : "dark"; document.documentElement.dataset.theme = t; try { localStorage.setItem("theme", t); } catch { /* ignore */ } setDark(!dark); };
  useEffect(() => { const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false); window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k); }, []);
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-bg/70 backdrop-blur-xl">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:rounded focus:bg-bg focus:p-2">Skip to content</a>
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3" aria-label="Main">
        <a href="#top" className="font-display text-lg font-extrabold grad">Chaithra B H</a>
        <ul className="hidden items-center gap-6 text-sm text-muted md:flex">
          {nav.map(([l, id]) => <li key={id}><a className="transition hover:text-ink" href={`#${id}`}>{l}</a></li>)}
        </ul>
        <div className="flex items-center gap-2">
          <button onClick={toggle} aria-label={dark ? "Switch to light mode" : "Switch to dark mode"} className="btn-g !p-2.5">{dark ? <Sun size={16} /> : <Moon size={16} />}</button>
          <button onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle menu" className="btn-g !p-2.5 md:hidden">{open ? <X size={16} /> : <Menu size={16} />}</button>
        </div>
      </nav>
      <AnimatePresence>{open && (
        <motion.ul initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden border-t border-line px-5 md:hidden">
          {nav.map(([l, id]) => <li key={id}><a onClick={() => setOpen(false)} className="block py-3 text-muted hover:text-ink" href={`#${id}`}>{l}</a></li>)}
        </motion.ul>)}</AnimatePresence>
    </header>
  );
}
