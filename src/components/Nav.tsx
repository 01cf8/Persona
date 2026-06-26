import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const ITEMS = [
  { id: "home", label: "Home", kana: "01", tag: "START" },
  { id: "about", label: "About", kana: "02", tag: "PROFILE" },
  { id: "projects", label: "Projects", kana: "03", tag: "MISSIONS" },
  { id: "skills", label: "Skills", kana: "04", tag: "ARCANA" },
  { id: "timeline", label: "Timeline", kana: "05", tag: "RECORD" },
  { id: "contact", label: "Contact", kana: "06", tag: "CONFIDANT" },
];

export function Nav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => {
      for (const i of ITEMS) {
        const el = document.getElementById(i.id);
        if (!el) continue;
        const r = el.getBoundingClientRect();
        if (r.top <= 120 && r.bottom >= 120) { setActive(i.id); break; }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const go = (id: string) => {
    setOpen(false);
    setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" }), 350);
  };

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 flex items-center justify-between px-4 py-4 md:px-8">
        <button
          onClick={() => go("home")}
          className="group relative flex items-center gap-2"
          data-hover
        >
          <span className="grid h-10 w-10 place-items-center bg-[#E60026] font-display text-xl text-white clip-shard">P</span>
          <span className="font-display text-lg tracking-widest text-white">
            P5.<span className="text-[#E60026]">DEV</span>
          </span>
        </button>

        <div className="hidden items-center gap-1 md:flex">
          {ITEMS.map((it) => (
            <button
              key={it.id}
              onClick={() => go(it.id)}
              data-hover
              className="group relative px-3 py-2 font-display text-sm tracking-widest text-white/70 transition hover:text-white"
            >
              <span className="mr-1 text-[#E60026]">{it.kana}</span>
              {it.label}
              {active === it.id && (
                <motion.span layoutId="navdot" className="absolute -bottom-0.5 left-1/2 h-1 w-6 -translate-x-1/2 bg-[#E60026]" />
              )}
            </button>
          ))}
        </div>

        <button
          onClick={() => setOpen(true)}
          data-hover
          className="relative grid h-12 w-12 place-items-center bg-[#E60026] text-white clip-tag md:h-14 md:w-14"
          aria-label="Open menu"
        >
          <Menu className="h-6 w-6" />
        </button>
      </header>

      <AnimatePresence>
        {open && <Overlay onClose={() => setOpen(false)} go={go} active={active} />}
      </AnimatePresence>
    </>
  );
}

function Overlay({ onClose, go, active }: { onClose: () => void; go: (id: string) => void; active: string }) {
  return (
    <motion.div
      className="fixed inset-0 z-[100] overflow-hidden"
      initial={{ pointerEvents: "auto" }}
    >
      {/* Diagonal sliding panels */}
      <motion.div
        initial={{ x: "-110%", skewX: -12 }}
        animate={{ x: 0, skewX: -12 }}
        exit={{ x: "-110%", skewX: -12 }}
        transition={{ duration: 0.5, ease: [0.77, 0, 0.175, 1] }}
        className="absolute inset-y-0 -left-20 w-[55%] bg-[#050505]"
      />
      <motion.div
        initial={{ x: "110%", skewX: -12 }}
        animate={{ x: 0, skewX: -12 }}
        exit={{ x: "110%", skewX: -12 }}
        transition={{ duration: 0.55, ease: [0.77, 0, 0.175, 1], delay: 0.05 }}
        className="absolute inset-y-0 -right-20 w-[55%] bg-[#E60026]"
      />
      <motion.div
        initial={{ x: "-110%", skewX: -12 }}
        animate={{ x: 0, skewX: -12 }}
        exit={{ x: "-110%", skewX: -12 }}
        transition={{ duration: 0.6, ease: [0.77, 0, 0.175, 1], delay: 0.1 }}
        className="absolute inset-y-0 -left-20 w-[35%] bg-[#111111]"
      />

      {/* Halftone overlay */}
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 0.25 }} exit={{ opacity: 0 }}
        transition={{ delay: 0.3 }}
        className="absolute inset-0 bg-halftone"
      />

      {/* Close */}
      <motion.button
        initial={{ opacity: 0, rotate: -90 }}
        animate={{ opacity: 1, rotate: 0 }}
        exit={{ opacity: 0 }}
        transition={{ delay: 0.4 }}
        onClick={onClose}
        data-hover
        className="absolute right-4 top-4 z-10 grid h-14 w-14 place-items-center bg-white text-[#050505] clip-tag md:right-8 md:top-8"
        aria-label="Close menu"
      >
        <X className="h-7 w-7" />
      </motion.button>

      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        transition={{ delay: 0.3 }}
        className="absolute left-4 top-4 z-10 font-mono text-xs tracking-widest text-white/70 md:left-8 md:top-8"
      >
        // SELECT YOUR DESTINATION
      </motion.div>

      {/* Menu items */}
      <nav className="relative z-10 flex h-full flex-col items-start justify-center gap-1 px-6 md:px-20">
        {ITEMS.map((it, i) => (
          <motion.button
            key={it.id}
            initial={{ x: -80, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -120, opacity: 0 }}
            transition={{ delay: 0.25 + i * 0.06, duration: 0.5, ease: [0.2, 0.9, 0.2, 1] }}
            onClick={() => go(it.id)}
            data-hover
            className="group flex items-baseline gap-4 text-left"
          >
            <span className="font-mono text-sm text-[#E60026] md:text-base">{it.kana}</span>
            <span
              className="font-display text-5xl leading-none tracking-tight transition-all duration-200 group-hover:translate-x-3 group-hover:skew-x-[-8deg] sm:text-7xl md:text-8xl"
              style={{
                color: active === it.id ? "#E60026" : "#fff",
                WebkitTextStroke: active === it.id ? "0" : undefined,
              }}
            >
              {it.label.toUpperCase()}
            </span>
            <span className="hidden font-mono text-xs tracking-widest text-white/40 group-hover:text-[#FFD400] md:inline">/{it.tag}</span>
          </motion.button>
        ))}
      </nav>

      {/* Floating decor */}
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        transition={{ delay: 0.5 }}
        className="pointer-events-none absolute bottom-6 right-6 hidden font-display text-9xl leading-none text-white/5 md:block"
      >
        TAKE
        <br />
        YOUR
        <br />
        HEART
      </motion.div>
    </motion.div>
  );
}
