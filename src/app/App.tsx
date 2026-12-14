import { useState } from "react";
import { ArrowUpRight, Menu, X, Minus } from "lucide-react";

const projects = [
  {
    id: "01",
    title: "FORMA",
    category: "Brand Identity",
    year: "2024",
    color: "#FFE500",
    desc: "Complete visual identity system for a Milan-based architecture studio. Typeface selection, wayfinding, print collateral.",
  },
  {
    id: "02",
    title: "VOID",
    category: "Digital Experience",
    year: "2024",
    color: "#FFFFFF",
    desc: "Interactive web installation for contemporary art space VOID Berlin. Motion, space, and raw code as medium.",
  },
  {
    id: "03",
    title: "MASA",
    category: "Editorial",
    year: "2023",
    color: "#FF2B2B",
    desc: "Quarterly print journal covering food culture and radical hospitality. Grid system, photography direction, body copy.",
  },
  {
    id: "04",
    title: "BLOK",
    category: "Campaign",
    year: "2023",
    color: "#0A0A0A",
    desc: "Global campaign for modular furniture brand BLOK. Outdoor, digital, packaging — one system across all surfaces.",
  },
];

const services = [
  "Brand Identity",
  "Art Direction",
  "Digital Design",
  "Editorial",
  "Motion",
  "Spatial",
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [hoveredProject, setHoveredProject] = useState<string | null>(null);
  const [activeFilter, setActiveFilter] = useState("All");

  const filters = ["All", "Brand", "Digital", "Editorial"];

  return (
    <div
      className="min-h-screen bg-background text-foreground"
      style={{ fontFamily: "'DM Sans', sans-serif" }}
    >
      {/* NAV */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b-[3px] border-foreground bg-background">
        <div className="flex items-center justify-between px-6 md:px-10 py-4">
          <span
            className="text-xl tracking-tighter"
            style={{ fontFamily: "'Archivo Black', sans-serif" }}
          >
            BRUUT
          </span>

          <div className="hidden md:flex items-center gap-10 text-sm font-medium tracking-wide">
            <a href="#work" className="hover:underline underline-offset-4 transition-all">Work</a>
            <a href="#about" className="hover:underline underline-offset-4 transition-all">About</a>
            <a href="#services" className="hover:underline underline-offset-4 transition-all">Services</a>
            <a
              href="#contact"
              className="bg-foreground text-primary-foreground px-5 py-2 text-sm font-bold border-[3px] border-foreground hover:bg-secondary hover:text-foreground transition-colors"
            >
              Let's Talk →
            </a>
          </div>

          <button
            className="md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden border-t-[3px] border-foreground bg-background px-6 py-6 flex flex-col gap-6 text-2xl font-bold">
            {["Work", "About", "Services", "Contact"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setMenuOpen(false)}
                className="hover:text-secondary transition-colors"
                style={{ fontFamily: "'Archivo Black', sans-serif" }}
              >
                {item}
              </a>
            ))}
          </div>
        )}
      </nav>

      {/* HERO */}
      <section className="pt-[73px] min-h-screen grid grid-cols-1 md:grid-cols-[1fr_1fr] border-b-[3px] border-foreground">
        {/* Left: headline */}
        <div className="flex flex-col justify-between p-6 md:p-10 border-b-[3px] md:border-b-0 md:border-r-[3px] border-foreground">
          <div className="mt-8">
            <div className="flex items-center gap-3 mb-10">
              <Minus size={14} />
              <span className="text-xs font-mono tracking-[0.2em] uppercase">
                Design Studio — Est. 2018
              </span>
            </div>
            <h1
              className="text-[clamp(3.5rem,10vw,9rem)] leading-[0.9] tracking-tighter mb-8"
              style={{ fontFamily: "'Archivo Black', sans-serif" }}
            >
              WE MAKE
              <br />
              <span className="text-secondary [-webkit-text-stroke:3px_#0A0A0A]">THINGS</span>
              <br />
              THAT HIT.
            </h1>
            <p className="text-lg text-muted-foreground max-w-sm leading-relaxed">
              Brutally honest design for brands that refuse to blend in.
              Identity, digital, print — all edges, no fluff.
            </p>
          </div>

          <div className="flex gap-4 mt-10 flex-wrap">
            <button className="bg-foreground text-primary-foreground px-8 py-4 font-bold text-base border-[3px] border-foreground shadow-[4px_4px_0px_#0A0A0A] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all">
              View Work →
            </button>
            <button className="bg-transparent text-foreground px-8 py-4 font-bold text-base border-[3px] border-foreground shadow-[4px_4px_0px_#0A0A0A] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all">
              Our Process
            </button>
          </div>
        </div>

        {/* Right: yellow block with stats */}
        <div className="bg-secondary flex flex-col justify-between p-6 md:p-10">
          <div className="flex justify-end">
            <span className="text-xs font-mono tracking-widest uppercase opacity-60">
              2018 — Present
            </span>
          </div>

          <div className="grid grid-cols-2 gap-0">
            {[
              { num: "127", label: "Projects Delivered" },
              { num: "38", label: "Brands Built" },
              { num: "14", label: "Countries Reached" },
              { num: "06", label: "Awards Won" },
            ].map(({ num, label }) => (
              <div
                key={label}
                className="border-[2px] border-foreground p-6"
              >
                <div
                  className="text-[3.5rem] leading-none tracking-tighter mb-1"
                  style={{ fontFamily: "'Archivo Black', sans-serif" }}
                >
                  {num}
                </div>
                <div className="text-sm font-medium opacity-70">{label}</div>
              </div>
            ))}
          </div>

          <div className="border-[2px] border-foreground p-4 bg-foreground text-primary-foreground mt-0">
            <p className="text-xs font-mono tracking-wide uppercase opacity-70 mb-1">Currently available for</p>
            <p className="font-bold text-secondary text-base">Q3 2025 Projects</p>
          </div>
        </div>
      </section>

      {/* SERVICES TICKER */}
      <section id="services" className="border-b-[3px] border-foreground overflow-hidden bg-foreground text-primary-foreground py-4">
        <div className="flex gap-0 animate-marquee whitespace-nowrap" style={{ animation: "marquee 18s linear infinite" }}>
          {[...services, ...services, ...services].map((s, i) => (
            <span key={i} className="inline-flex items-center gap-6 px-8 text-sm font-bold tracking-[0.2em] uppercase">
              {s} <span className="text-secondary text-xl leading-none">✦</span>
            </span>
          ))}
        </div>
        <style>{`
          @keyframes marquee {
            from { transform: translateX(0); }
            to { transform: translateX(-50%); }
          }
        `}</style>
      </section>

      {/* WORK */}
      <section id="work" className="border-b-[3px] border-foreground">
        {/* Section header */}
        <div className="flex items-end justify-between px-6 md:px-10 py-8 border-b-[3px] border-foreground flex-wrap gap-4">
          <h2
            className="text-[clamp(2rem,6vw,5rem)] leading-none tracking-tighter"
            style={{ fontFamily: "'Archivo Black', sans-serif" }}
          >
            SELECTED WORK
          </h2>
          <div className="flex gap-0">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className={`px-5 py-2 text-sm font-bold border-[2px] border-foreground transition-colors ${
                  activeFilter === f
                    ? "bg-foreground text-primary-foreground"
                    : "bg-transparent hover:bg-secondary"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* Projects */}
        <div>
          {projects.map((project, idx) => (
            <div
              key={project.id}
              className={`group flex flex-col md:flex-row items-stretch border-b-[3px] border-foreground cursor-pointer transition-all ${
                hoveredProject === project.id ? "" : ""
              }`}
              onMouseEnter={() => setHoveredProject(project.id)}
              onMouseLeave={() => setHoveredProject(null)}
            >
              {/* Number + color swatch */}
              <div
                className="w-full md:w-24 flex md:flex-col items-center justify-between md:justify-start md:gap-6 px-6 py-4 md:py-8 border-b-[3px] md:border-b-0 md:border-r-[3px] border-foreground transition-colors duration-200"
                style={{ backgroundColor: hoveredProject === project.id ? project.color : "transparent" }}
              >
                <span
                  className="text-xs font-mono tracking-widest"
                  style={{ fontFamily: "'DM Mono', monospace" }}
                >
                  {project.id}
                </span>
                <span className="text-xs text-muted-foreground hidden md:block">{project.year}</span>
              </div>

              {/* Title + desc */}
              <div className="flex-1 px-6 md:px-10 py-6 md:py-8 border-b-[3px] md:border-b-0 md:border-r-[3px] border-foreground">
                <div className="text-xs font-mono tracking-widest uppercase text-muted-foreground mb-3">
                  {project.category}
                </div>
                <h3
                  className="text-[clamp(1.8rem,4vw,3.5rem)] leading-none tracking-tighter mb-4"
                  style={{ fontFamily: "'Archivo Black', sans-serif" }}
                >
                  {project.title}
                </h3>
                <p className="text-base text-muted-foreground max-w-md leading-relaxed hidden md:block">
                  {project.desc}
                </p>
              </div>

              {/* CTA */}
              <div className="flex items-center justify-center px-8 py-6 md:py-0 md:w-32">
                <div className="w-12 h-12 border-[3px] border-foreground flex items-center justify-center group-hover:bg-foreground group-hover:text-primary-foreground transition-colors">
                  <ArrowUpRight size={20} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT / MANIFESTO */}
      <section id="about" className="border-b-[3px] border-foreground grid grid-cols-1 md:grid-cols-[1fr_2fr]">
        <div className="border-b-[3px] md:border-b-0 md:border-r-[3px] border-foreground p-6 md:p-10 bg-foreground text-primary-foreground flex flex-col justify-between">
          <div>
            <Minus size={14} className="mb-6 text-secondary" />
            <span className="text-xs font-mono tracking-[0.2em] uppercase text-secondary">
              Who We Are
            </span>
          </div>
          <h2
            className="text-[clamp(2rem,5vw,4rem)] leading-none tracking-tighter mt-8"
            style={{ fontFamily: "'Archivo Black', sans-serif" }}
          >
            ABOUT
            <br />
            BRUUT
          </h2>
        </div>

        <div className="p-6 md:p-10 md:p-16 flex flex-col justify-center gap-8">
          <p
            className="text-[clamp(1.4rem,3vw,2.2rem)] leading-tight tracking-tight font-bold"
            style={{ fontFamily: "'Archivo Black', sans-serif" }}
          >
            "Design that tries to be liked by everyone
            ends up remembered by no one."
          </p>
          <p className="text-base text-muted-foreground leading-relaxed max-w-xl">
            BRUUT is a design studio based in Amsterdam and Jakarta. We work with
            founders, cultural institutions, and ambitious brands who know that
            the best design makes a sharp, singular statement — not a compromise.
          </p>
          <p className="text-base text-muted-foreground leading-relaxed max-w-xl">
            Our process starts with a question: what should this brand be known for?
            Everything follows from the answer — honest, direct, and built to last
            longer than a trend cycle.
          </p>
          <div className="flex gap-0 mt-2 flex-wrap">
            {["Amsterdam", "Jakarta", "Remote"].map((loc) => (
              <span
                key={loc}
                className="border-[2px] border-foreground px-4 py-2 text-xs font-mono tracking-widest uppercase mr-[-2px]"
              >
                {loc}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="border-b-[3px] border-foreground">
        <div className="px-6 md:px-10 py-8 border-b-[3px] border-foreground">
          <h2
            className="text-[clamp(2rem,5vw,4rem)] leading-none tracking-tighter"
            style={{ fontFamily: "'Archivo Black', sans-serif" }}
          >
            HOW WE WORK
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4">
          {[
            { step: "01", title: "Diagnose", desc: "Deep dive into your brand, audience, and competitive space. No assumptions, no shortcuts." },
            { step: "02", title: "Define", desc: "A single, clear positioning statement that everything else plugs into. If it's not sharp, we sharpen it." },
            { step: "03", title: "Design", desc: "Visual exploration, system-building, refinement. We work fast but we don't rush the good stuff." },
            { step: "04", title: "Deploy", desc: "Delivery, handoff, and ongoing support. We stay until it's actually working in the world." },
          ].map(({ step, title, desc }, idx) => (
            <div
              key={step}
              className={`p-8 border-b-[3px] md:border-b-0 border-foreground ${
                idx < 3 ? "md:border-r-[3px]" : ""
              } hover:bg-secondary transition-colors group`}
            >
              <div
                className="text-[3rem] leading-none tracking-tighter text-muted-foreground group-hover:text-foreground mb-6 transition-colors"
                style={{ fontFamily: "'Archivo Black', sans-serif" }}
              >
                {step}
              </div>
              <div
                className="text-xl font-bold mb-3"
                style={{ fontFamily: "'Archivo Black', sans-serif" }}
              >
                {title}
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA BANNER */}
      <section
        id="contact"
        className="bg-secondary border-b-[3px] border-foreground p-8 md:p-16 flex flex-col md:flex-row items-start md:items-center justify-between gap-8"
      >
        <div>
          <h2
            className="text-[clamp(2.5rem,8vw,7rem)] leading-none tracking-tighter mb-4"
            style={{ fontFamily: "'Archivo Black', sans-serif" }}
          >
            GOT A
            <br />
            PROJECT?
          </h2>
          <p className="text-lg text-muted-foreground max-w-md">
            We take on 4–6 projects per quarter. If your timeline works,
            let's find out if we do too.
          </p>
        </div>

        <div className="flex flex-col gap-4 shrink-0">
          <a
            href="mailto:hello@bruut.studio"
            className="inline-flex items-center gap-3 bg-foreground text-primary-foreground px-8 py-5 font-bold text-lg border-[3px] border-foreground shadow-[6px_6px_0px_#0A0A0A] hover:shadow-none hover:translate-x-1.5 hover:translate-y-1.5 transition-all"
            style={{ fontFamily: "'Archivo Black', sans-serif" }}
          >
            hello@bruut.studio <ArrowUpRight size={20} />
          </a>
          <a
            href="#"
            className="inline-flex items-center gap-3 bg-transparent text-foreground px-8 py-5 font-bold text-lg border-[3px] border-foreground shadow-[6px_6px_0px_#0A0A0A] hover:shadow-none hover:translate-x-1.5 hover:translate-y-1.5 transition-all text-center justify-center"
          >
            Book a Call
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="px-6 md:px-10 py-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <span
          className="text-2xl tracking-tighter"
          style={{ fontFamily: "'Archivo Black', sans-serif" }}
        >
          BRUUT
        </span>

        <div className="flex flex-wrap gap-8 text-sm text-muted-foreground">
          {["Instagram", "LinkedIn", "Dribbble", "Twitter"].map((link) => (
            <a key={link} href="#" className="hover:text-foreground hover:underline underline-offset-4 transition-colors">
              {link}
            </a>
          ))}
        </div>

        <span
          className="text-xs font-mono tracking-widest text-muted-foreground"
          style={{ fontFamily: "'DM Mono', monospace" }}
        >
          © 2025 BRUUT STUDIO
        </span>
      </footer>
    </div>
  );
}
