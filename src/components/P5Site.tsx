import { motion, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode, type MouseEvent } from "react";
import { ArrowRight, ArrowUpRight, Github, Linkedin, Twitter, Mail, Sparkles, Zap, Code2, Palette, Rocket, Brain } from "lucide-react";

/* ---------- Helpers ---------- */

function MagneticButton({
  children, className = "", onClick, variant = "primary",
}: { children: ReactNode; className?: string; onClick?: () => void; variant?: "primary" | "ghost" }) {
  const ref = useRef<HTMLButtonElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 200, damping: 15 });
  const sy = useSpring(y, { stiffness: 200, damping: 15 });

  const onMove = (e: MouseEvent<HTMLButtonElement>) => {
    const r = ref.current!.getBoundingClientRect();
    x.set((e.clientX - r.left - r.width / 2) * 0.35);
    y.set((e.clientY - r.top - r.height / 2) * 0.35);
  };
  const reset = () => { x.set(0); y.set(0); };

  const base = "relative inline-flex items-center gap-3 px-7 py-4 font-display text-base tracking-widest uppercase clip-tag overflow-hidden group";
  const styles = variant === "primary"
    ? "bg-[#E60026] text-white"
    : "bg-transparent border-2 border-white text-white";

  return (
    <motion.button
      ref={ref}
      onClick={onClick}
      onMouseMove={onMove}
      onMouseLeave={reset}
      style={{ x: sx, y: sy }}
      data-hover
      className={`${base} ${styles} ${className}`}
    >
      <span className="absolute inset-0 -translate-x-full bg-black transition-transform duration-300 group-hover:translate-x-0" />
      <span className="relative z-10 flex items-center gap-3 transition group-hover:skew-x-[-6deg]">
        {children}
      </span>
    </motion.button>
  );
}

function SectionHeading({ kana, title, sub }: { kana: string; title: string; sub?: string }) {
  return (
    <div className="relative mb-12 md:mb-20">
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        className="flex items-baseline gap-4"
      >
        <span className="font-mono text-sm tracking-[0.3em] text-[#E60026]">/ {kana}</span>
        <span className="h-px flex-1 bg-white/20" />
        {sub && <span className="hidden font-mono text-xs uppercase tracking-widest text-white/50 md:inline">{sub}</span>}
      </motion.div>
      <motion.h2
        initial={{ opacity: 0, y: 40, skewX: -8 }}
        whileInView={{ opacity: 1, y: 0, skewX: -6 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6, ease: [0.2, 0.9, 0.2, 1] }}
        className="mt-3 font-display text-6xl leading-[0.85] tracking-tight sm:text-8xl md:text-[10rem]"
      >
        {title}
      </motion.h2>
    </div>
  );
}

function TiltCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 200, damping: 20 });
  const sry = useSpring(ry, { stiffness: 200, damping: 20 });

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const r = ref.current!.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    ry.set(px * 14);
    rx.set(-py * 14);
  };
  const reset = () => { rx.set(0); ry.set(0); };

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={reset}
      style={{ rotateX: srx, rotateY: sry, transformPerspective: 1000 }}
      className={className}
      data-hover
    >
      {children}
    </motion.div>
  );
}

/* ---------- Hero ---------- */

function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y1 = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -150]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section id="home" ref={ref} className="relative flex min-h-screen items-center overflow-hidden">
      {/* Background layers */}
      <motion.div style={{ y: y1 }} className="pointer-events-none absolute inset-0 bg-halftone-red opacity-30" />
      <motion.div style={{ y: y2 }} className="pointer-events-none absolute inset-0">
        <div className="absolute -right-40 top-20 h-[80vh] w-[80vh] rotate-12 bg-stripes opacity-90 clip-shard" />
      </motion.div>
      <div className="pointer-events-none absolute inset-0 bg-noise opacity-40 mix-blend-overlay" />

      {/* Floating shards */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="pointer-events-none absolute bg-white/5"
          style={{
            left: `${10 + i * 14}%`, top: `${15 + (i % 3) * 25}%`,
            width: 60 + i * 10, height: 60 + i * 10,
            clipPath: "polygon(20% 0,100% 0,80% 100%,0 100%)",
          }}
          animate={{ y: [0, -20, 0], rotate: [0, 8, 0] }}
          transition={{ duration: 4 + i, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}

      <motion.div style={{ opacity }} className="relative z-10 mx-auto w-full max-w-7xl px-6 pt-32 md:px-12">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-6 inline-flex items-center gap-3 bg-white px-4 py-2 font-mono text-xs tracking-widest text-black clip-tag"
        >
          <span className="h-2 w-2 animate-pulse bg-[#E60026]" />
          PORTFOLIO / V.05 / ONLINE
        </motion.div>

        <h1 className="font-display leading-[0.82] tracking-tight">
          {["TAKE", "YOUR", "HEART"].map((word, i) => (
            <motion.span
              key={word}
              initial={{ y: 120, opacity: 0, skewY: 6 }}
              animate={{ y: 0, opacity: 1, skewY: 0 }}
              transition={{ delay: 0.3 + i * 0.12, duration: 0.7, ease: [0.2, 0.9, 0.2, 1] }}
              className="block text-[18vw] leading-[0.82] sm:text-[14vw] md:text-[12rem]"
              style={i === 1 ? { color: "#E60026" } : i === 2 ? { WebkitTextStroke: "3px #fff", color: "transparent" } : {}}
            >
              {word}
            </motion.span>
          ))}
        </h1>

        <div className="mt-8 grid items-end gap-10 md:grid-cols-[1fr_auto]">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="max-w-md text-base text-white/70 md:text-lg"
          >
            <span className="font-mono text-[#FFD400]">{"> "}</span>
            Independent designer & developer crafting{" "}
            <span className="text-white">rebellious digital experiences</span> that refuse to be ordinary.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.05 }}
            className="flex flex-wrap gap-4"
          >
            <MagneticButton onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}>
              Enter <ArrowRight className="h-4 w-4" />
            </MagneticButton>
            <MagneticButton variant="ghost" onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}>
              Contact
            </MagneticButton>
          </motion.div>
        </div>

        {/* Vertical label */}
        <div className="absolute right-4 top-1/2 hidden -translate-y-1/2 rotate-90 font-mono text-xs tracking-[0.4em] text-white/40 md:block">
          SCROLL ↓ INFILTRATE
        </div>
      </motion.div>

      {/* Bottom marquee */}
      <div className="absolute bottom-0 left-0 right-0 overflow-hidden border-y-2 border-white bg-[#E60026] py-3">
        <div className="flex w-max animate-marquee gap-12 whitespace-nowrap font-display text-2xl tracking-widest text-white">
          {[..."▲ STYLISH ▲ REBELLIOUS ▲ CINEMATIC ▲ BOLD ▲ FAST ▲ DESIGNED 2026 ▲ STYLISH ▲ REBELLIOUS ▲ CINEMATIC ▲ BOLD ▲ FAST ▲ DESIGNED 2026 ".split(" ")].map((w, i) => (
            <span key={i}>{w}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- About ---------- */

function About() {
  return (
    <section id="about" className="relative px-6 py-32 md:px-12">
      <div className="mx-auto max-w-7xl">
        <SectionHeading kana="02" title="PROFILE" sub="Confidant Data" />
        <div className="grid gap-12 md:grid-cols-[1.2fr_1fr]">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <p className="text-2xl leading-relaxed text-white md:text-3xl">
              I build interfaces that <span className="bg-[#E60026] px-2 text-white">refuse to whisper</span>. Loud typography, sharp edges, and motion with attitude.
            </p>
            <p className="text-lg leading-relaxed text-white/70">
              Six years deep into the intersection of brand, code, and motion. I work with founders and studios who want product surfaces that look like nothing else on the timeline.
            </p>
            <div className="grid grid-cols-3 gap-4 pt-6">
              {[
                { n: "47", l: "Projects" },
                { n: "12", l: "Awards" },
                { n: "∞", l: "Coffees" },
              ].map((s) => (
                <div key={s.l} className="border-l-4 border-[#E60026] bg-[#111] p-4 clip-tag">
                  <div className="font-display text-4xl text-white md:text-5xl">{s.n}</div>
                  <div className="font-mono text-xs uppercase tracking-widest text-white/50">{s.l}</div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: -3 }}
            whileInView={{ opacity: 1, scale: 1, rotate: -3 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative aspect-[3/4] overflow-hidden bg-[#E60026] clip-shard">
              <div className="absolute inset-0 bg-halftone opacity-40" />
              <div className="absolute inset-0 bg-stripes opacity-20" />
              <div className="absolute bottom-6 left-6 right-6">
                <div className="font-display text-7xl leading-none text-white">
                  CODE
                  <br />
                  <span className="text-stroke">NAME</span>
                </div>
                <div className="mt-3 font-mono text-xs uppercase tracking-widest text-white/90">
                  THE.ARCHITECT
                </div>
              </div>
              <div className="absolute right-4 top-4 grid h-12 w-12 place-items-center bg-black font-display text-white clip-shard">P5</div>
            </div>
            <div className="absolute -bottom-4 -left-4 -z-10 h-full w-full border-2 border-white" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Projects ---------- */

const PROJECTS = [
  { tag: "01", title: "PHANTOM OS", desc: "Operating system concept for a rogue collective.", cat: "Brand · Web · Motion", color: "#E60026" },
  { tag: "02", title: "VELVET ROOM", desc: "Editorial platform for underground music critics.", cat: "Editorial · CMS", color: "#FFD400" },
  { tag: "03", title: "MEMENTO", desc: "Visual journaling app with brutal honesty.", cat: "Product · iOS", color: "#ffffff" },
  { tag: "04", title: "MORGANA", desc: "AI companion with attitude. Strategy & UI.", cat: "AI · Conversational", color: "#E60026" },
];

function Projects() {
  return (
    <section id="projects" className="relative px-6 py-32 md:px-12">
      <div className="mx-auto max-w-7xl">
        <SectionHeading kana="03" title="MISSIONS" sub="Selected Work" />
        <div className="grid gap-8 md:grid-cols-2">
          {PROJECTS.map((p, i) => (
            <motion.div
              key={p.tag}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.08, duration: 0.6 }}
            >
              <TiltCard className="group relative h-full">
                <div className="relative h-full overflow-hidden border-2 border-white/10 bg-[#111] p-8 transition-all duration-300 group-hover:border-[#E60026]">
                  {/* Animated border sweep */}
                  <span className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <span className="absolute left-0 top-0 h-0.5 w-full origin-left scale-x-0 bg-[#E60026] transition-transform duration-500 group-hover:scale-x-100" />
                    <span className="absolute right-0 top-0 h-full w-0.5 origin-top scale-y-0 bg-[#E60026] transition-transform delay-100 duration-500 group-hover:scale-y-100" />
                    <span className="absolute bottom-0 right-0 h-0.5 w-full origin-right scale-x-0 bg-[#E60026] transition-transform delay-200 duration-500 group-hover:scale-x-100" />
                    <span className="absolute bottom-0 left-0 h-full w-0.5 origin-bottom scale-y-0 bg-[#E60026] transition-transform delay-[300ms] duration-500 group-hover:scale-y-100" />
                  </span>

                  <div className="mb-6 flex items-center justify-between">
                    <span className="font-mono text-xs tracking-widest text-[#E60026]">MISSION {p.tag}</span>
                    <ArrowUpRight className="h-6 w-6 text-white transition-transform duration-300 group-hover:rotate-45 group-hover:text-[#E60026]" />
                  </div>

                  <div className="relative mb-6 aspect-[16/10] overflow-hidden" style={{ background: p.color }}>
                    <div className="absolute inset-0 bg-halftone opacity-30" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span
                        className="font-display text-7xl leading-none transition-transform duration-500 group-hover:scale-110"
                        style={{ color: p.color === "#ffffff" ? "#000" : "#fff", WebkitTextStroke: p.color === "#FFD400" ? "2px #000" : undefined }}
                      >
                        {p.title.split(" ")[0]}
                      </span>
                    </div>
                    <div className="absolute right-3 top-3 bg-black/80 px-2 py-1 font-mono text-[10px] tracking-widest text-white">
                      {p.cat}
                    </div>
                  </div>

                  <h3 className="font-display text-4xl text-white">{p.title}</h3>
                  <p className="mt-2 text-white/60">{p.desc}</p>

                  <div className="mt-6 max-h-0 overflow-hidden opacity-0 transition-all duration-500 group-hover:max-h-40 group-hover:opacity-100">
                    <div className="flex flex-wrap gap-2">
                      {["Strategy", "Design", "Build", "Motion"].map((t) => (
                        <span key={t} className="bg-white px-3 py-1 font-mono text-xs uppercase text-black">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Skills ---------- */

const SKILLS = [
  { icon: Code2, t: "Engineering", d: "React, TS, Next, edge runtimes", v: 96 },
  { icon: Palette, t: "Visual Design", d: "Brand systems, editorial, UI", v: 92 },
  { icon: Zap, t: "Motion", d: "Framer Motion, GSAP, WebGL", v: 88 },
  { icon: Brain, t: "Strategy", d: "Positioning, narrative, IA", v: 84 },
  { icon: Rocket, t: "Product", d: "0 → 1, prototyping, launch", v: 90 },
  { icon: Sparkles, t: "Direction", d: "Art direction, creative review", v: 86 },
];

function Skills() {
  return (
    <section id="skills" className="relative overflow-hidden px-6 py-32 md:px-12">
      <div className="absolute inset-0 bg-halftone opacity-10" />
      <div className="relative mx-auto max-w-7xl">
        <SectionHeading kana="04" title="ARCANA" sub="Stat Sheet" />
        <div className="grid gap-px bg-white/10 md:grid-cols-3">
          {SKILLS.map((s, i) => (
            <motion.div
              key={s.t}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="group relative bg-[#050505] p-8 transition-colors hover:bg-[#E60026]"
              data-hover
            >
              <div className="mb-4 flex items-start justify-between">
                <s.icon className="h-8 w-8 text-[#E60026] transition group-hover:rotate-12 group-hover:text-white" />
                <span className="font-mono text-xs tracking-widest text-white/40 group-hover:text-white/80">
                  LV.{s.v}
                </span>
              </div>
              <h3 className="font-display text-3xl text-white">{s.t}</h3>
              <p className="mt-2 text-sm text-white/60 group-hover:text-white/90">{s.d}</p>
              <div className="mt-6 h-1 w-full bg-white/10">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${s.v}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.2 + i * 0.05 }}
                  className="h-full bg-[#FFD400] group-hover:bg-white"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Timeline ---------- */

const TIMELINE = [
  { y: "2026", t: "Independent Studio", d: "Launched solo practice. Working with rebels." },
  { y: "2024", t: "Lead Designer · Eclipse", d: "Directed brand & product for a 50-person fintech." },
  { y: "2022", t: "Senior IC · Loom", d: "Shipped motion-heavy design system across web." },
  { y: "2020", t: "Co-founder · Mask Studio", d: "Two-person agency. Twelve clients. One vibe." },
  { y: "2018", t: "First Pixel", d: "Started where everyone starts. CSS gradients." },
];

function Timeline() {
  return (
    <section id="timeline" className="relative px-6 py-32 md:px-12">
      <div className="mx-auto max-w-5xl">
        <SectionHeading kana="05" title="RECORD" sub="Timeline" />
        <div className="relative">
          <div className="absolute left-4 top-0 h-full w-0.5 bg-gradient-to-b from-[#E60026] via-white/30 to-transparent md:left-1/2" />
          {TIMELINE.map((e, i) => (
            <motion.div
              key={e.y}
              initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5 }}
              className={`relative mb-12 grid grid-cols-[auto_1fr] gap-6 md:grid-cols-2 md:gap-12 ${i % 2 === 1 ? "md:[&>*:first-child]:order-2" : ""}`}
            >
              <div className={`md:text-${i % 2 === 0 ? "right" : "left"} ${i % 2 === 0 ? "md:pr-12" : "md:pl-12"}`}>
                <div className="font-display text-6xl text-[#E60026] md:text-7xl">{e.y}</div>
              </div>
              <div className={`relative ${i % 2 === 1 ? "md:pr-12 md:text-right" : "md:pl-12"}`}>
                <span className="absolute -left-[1.85rem] top-2 grid h-4 w-4 place-items-center bg-[#E60026] clip-shard md:left-auto md:right-auto md:top-2"
                  style={i % 2 === 0 ? { left: "-3.5rem" } : { right: "-3.5rem" }}
                />
                <h3 className="font-display text-3xl text-white">{e.t}</h3>
                <p className="mt-1 text-white/60">{e.d}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Contact ---------- */

function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden px-6 py-32 md:px-12">
      <div className="pointer-events-none absolute inset-0 bg-halftone-red opacity-20" />
      <div className="relative mx-auto max-w-7xl">
        <SectionHeading kana="06" title="CONFIDANT" sub="Open Channel" />
        <div className="grid gap-12 md:grid-cols-[1.5fr_1fr]">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="font-display text-5xl leading-tight text-white md:text-7xl">
              GOT A{" "}
              <span className="text-stroke-red">MISSION?</span>
              <br />
              LET'S <span className="text-[#E60026]">RIDE.</span>
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <MagneticButton>
                <Mail className="h-4 w-4" /> hello@p5.dev
              </MagneticButton>
            </div>
            <div className="mt-10 flex gap-3">
              {[Github, Twitter, Linkedin].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  data-hover
                  className="group grid h-12 w-12 place-items-center border-2 border-white/30 bg-transparent text-white transition-all hover:-skew-x-6 hover:border-[#E60026] hover:bg-[#E60026]"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            onSubmit={(e) => e.preventDefault()}
            className="space-y-4 border-2 border-white/20 bg-[#111] p-6 md:p-8"
          >
            <div>
              <label className="block font-mono text-xs uppercase tracking-widest text-white/50">Name</label>
              <input className="mt-2 w-full border-b-2 border-white/20 bg-transparent py-2 text-white outline-none transition focus:border-[#E60026]" placeholder="Joker" />
            </div>
            <div>
              <label className="block font-mono text-xs uppercase tracking-widest text-white/50">Email</label>
              <input className="mt-2 w-full border-b-2 border-white/20 bg-transparent py-2 text-white outline-none transition focus:border-[#E60026]" placeholder="you@palace.jp" />
            </div>
            <div>
              <label className="block font-mono text-xs uppercase tracking-widest text-white/50">Brief</label>
              <textarea rows={4} className="mt-2 w-full border-b-2 border-white/20 bg-transparent py-2 text-white outline-none transition focus:border-[#E60026]" placeholder="Tell me everything..." />
            </div>
            <MagneticButton>
              Send <ArrowRight className="h-4 w-4" />
            </MagneticButton>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="relative border-t-2 border-[#E60026] bg-[#050505] px-6 py-12 md:px-12">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <div className="font-display text-4xl text-white">
          P5.<span className="text-[#E60026]">DEV</span>
        </div>
        <div className="font-mono text-xs uppercase tracking-widest text-white/50">
          © 2026 / NO COPYRIGHTED CONTENT / ORIGINAL WORK
        </div>
      </div>
    </footer>
  );
}

/* ---------- Loader & Progress ---------- */

function Loader({ done }: { done: () => void }) {
  const [pct, setPct] = useState(0);
  useEffect(() => {
    let n = 0;
    const id = setInterval(() => {
      n += Math.random() * 18 + 6;
      if (n >= 100) { n = 100; clearInterval(id); setTimeout(done, 350); }
      setPct(Math.floor(n));
    }, 90);
    return () => clearInterval(id);
  }, [done]);
  return (
    <motion.div
      exit={{ y: "-100%" }}
      transition={{ duration: 0.8, ease: [0.77, 0, 0.175, 1] }}
      className="fixed inset-0 z-[200] flex items-center justify-center bg-[#E60026]"
    >
      <div className="absolute inset-0 bg-halftone opacity-30" />
      <div className="relative text-center">
        <div className="font-display text-8xl leading-none text-white md:text-9xl">
          {pct}<span className="text-stroke">%</span>
        </div>
        <div className="mt-4 font-mono text-xs uppercase tracking-[0.4em] text-white">Infiltrating</div>
      </div>
    </motion.div>
  );
}

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
  return <motion.div style={{ scaleX }} className="fixed left-0 top-0 z-[60] h-1 w-full origin-left bg-[#E60026]" />;
}

/* ---------- Page ---------- */

import { Cursor } from "./Cursor";
import { Nav } from "./Nav";
import { AnimatePresence as AP } from "framer-motion";

export function P5Site() {
  const [loading, setLoading] = useState(true);
  return (
    <div className="relative bg-[#050505]">
      <AP>{loading && <Loader key="l" done={() => setLoading(false)} />}</AP>
      <Cursor />
      <ScrollProgress />
      <Nav />
      <main>
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Timeline />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
