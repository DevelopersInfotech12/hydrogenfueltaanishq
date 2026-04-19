import Head from "next/head";
import { useState, useEffect } from "react";

const STATS = [
  { value: "142", unit: "MJ/kg", label: "Energy Density", desc: "3× more than gasoline" },
  { value: "0", unit: "g/km", label: "CO₂ Emissions", desc: "Pure water vapour only" },
  { value: "3min", unit: "", label: "Refuel Time", desc: "As fast as petrol" },
  { value: "700+", unit: "km", label: "Range per Tank", desc: "Zero-anxiety driving" },
];

const STEPS = [
  {
    num: "01",
    title: "Electrolysis",
    desc: "Renewable electricity splits water molecules into hydrogen and oxygen through electrolysis — zero carbon, pure chemistry.",
    icon: "⚡",
  },
  {
    num: "02",
    title: "Compression & Storage",
    desc: "Hydrogen is compressed to 700 bar and stored in ultra-strong composite tanks built to survive extreme conditions.",
    icon: "🔋",
  },
  {
    num: "03",
    title: "Fuel Cell Reaction",
    desc: "Hydrogen reacts with oxygen in the fuel cell stack, generating electricity to power the motor — the only by-product is water.",
    icon: "⚗️",
  },
];

const SECTORS = [
  { icon: "🚛", name: "Heavy Transport", detail: "Long-haul trucking & freight" },
  { icon: "✈️", name: "Aviation", detail: "Sustainable air travel" },
  { icon: "🚢", name: "Maritime", detail: "Zero-emission shipping" },
  { icon: "🏭", name: "Industry", detail: "Green steel & chemicals" },
  { icon: "🚄", name: "Rail", detail: "Hydrogen-powered trains" },
  { icon: "🏘️", name: "Heating", detail: "Residential & commercial" },
];

function HydrogenAtom() {
  return (
    <div className="relative w-72 h-72 flex items-center justify-center mx-auto">
      {/* Core */}
      <div className="relative z-10 w-20 h-20 rounded-full molecule-orb glow-cyan flex items-center justify-center">
        <span className="font-display text-4xl text-cyan-400 text-glow">H₂</span>
      </div>

      {/* Orbit rings */}
      <div className="absolute inset-0 rounded-full border border-cyan-500/20" />
      <div className="absolute inset-4 rounded-full border border-cyan-400/10 rotate-45" />
      <div
        className="absolute inset-8 rounded-full border border-cyan-300/10"
        style={{ borderRadius: "50%", transform: "rotate(60deg) scaleX(0.5)" }}
      />

      {/* Electrons */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="electron-1 absolute">
          <div className="w-3 h-3 rounded-full bg-cyan-400 glow-cyan" />
        </div>
        <div className="electron-2 absolute">
          <div className="w-2 h-2 rounded-full bg-cyan-300" style={{ opacity: 0.8 }} />
        </div>
        <div className="electron-3 absolute">
          <div className="w-2.5 h-2.5 rounded-full bg-cyan-500" style={{ opacity: 0.6 }} />
        </div>
      </div>

      {/* Glow pulse */}
      <div className="absolute inset-0 rounded-full bg-cyan-500/5 animate-pulse-slow" />
    </div>
  );
}

function NavBar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-slate-950/90 backdrop-blur-md border-b border-cyan-500/10" : ""
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-cyan-400/20 border border-cyan-400/40 flex items-center justify-center">
            <span className="text-cyan-400 font-display text-sm">H</span>
          </div>
          <span className="font-display text-xl tracking-widest text-white">HYDROCORE</span>
        </div>
        <div className="hidden md:flex items-center gap-8 font-body text-sm text-slate-400">
          {["Technology", "Applications", "Process", "Future"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="hover:text-cyan-400 transition-colors duration-200 tracking-wide"
            >
              {item}
            </a>
          ))}
        </div>
        <a
          href="#contact"
          className="hidden md:block px-5 py-2 border border-cyan-400/40 text-cyan-400 font-body text-sm rounded-sm hover:bg-cyan-400/10 transition-all duration-200 tracking-wide"
        >
          Get Started
        </a>
      </div>
    </nav>
  );
}

export default function Home() {
  return (
    <>
      <Head>
        <title>HydroCore — The Future of Clean Energy</title>
        <meta name="description" content="Hydrogen fuel technology for a zero-emission world." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <NavBar />

      <main className="min-h-screen bg-slate-950 text-white">

        {/* ── HERO ── */}
        <section className="relative min-h-screen grid-bg flex items-center overflow-hidden">
          {/* Background glow blobs */}
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/8 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-cyan-400/5 rounded-full blur-2xl pointer-events-none" />

          <div className="max-w-7xl mx-auto px-6 py-32 grid lg:grid-cols-2 gap-16 items-center w-full">
            {/* Left */}
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 border border-cyan-400/30 rounded-sm mb-8 fade-in">
                <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                <span className="font-mono text-xs text-cyan-400 tracking-widest uppercase">
                  Clean Energy Revolution
                </span>
              </div>

              <h1 className="font-display text-7xl md:text-8xl lg:text-9xl leading-none tracking-wider mb-6 fade-in-delay-1">
                HYDROGEN
                <br />
                <span className="text-cyan-400 text-glow">FUEL</span>
                <br />
                CELLS
              </h1>

              <p className="font-body text-slate-400 text-lg leading-relaxed max-w-md mb-10 fade-in-delay-2">
                The most abundant element in the universe is powering a zero-emission future.
                No CO₂. No compromise. Just pure energy.
              </p>

              <div className="flex flex-wrap gap-4 fade-in-delay-3">
                <a
                  href="#technology"
                  className="px-8 py-3.5 bg-cyan-400 text-slate-950 font-body font-semibold text-sm rounded-sm hover:bg-cyan-300 transition-colors duration-200 tracking-wide"
                >
                  Explore Technology →
                </a>
                <a
                  href="#process"
                  className="px-8 py-3.5 border border-slate-600 text-slate-300 font-body text-sm rounded-sm hover:border-cyan-400/50 hover:text-cyan-400 transition-all duration-200 tracking-wide"
                >
                  How It Works
                </a>
              </div>
            </div>

            {/* Right — Atom animation */}
            <div className="flex justify-center fade-in-delay-2">
              <div className="animate-float">
                <HydrogenAtom />
              </div>
            </div>
          </div>

          {/* Scroll indicator */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
            <span className="font-mono text-xs text-slate-500 tracking-widest">SCROLL</span>
            <div className="w-px h-12 bg-gradient-to-b from-slate-500 to-transparent" />
          </div>
        </section>

        {/* ── STATS ── */}
        <section id="technology" className="py-24 bg-slate-900/40">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <p className="font-mono text-xs text-cyan-400 tracking-widest uppercase mb-3">By the numbers</p>
              <h2 className="font-display text-5xl md:text-6xl tracking-wider">THE NUMBERS</h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-cyan-400/5">
              {STATS.map((s) => (
                <div key={s.label} className="stat-card p-8 transition-all duration-300 group cursor-default">
                  <div className="flex items-end gap-1 mb-2">
                    <span className="font-display text-5xl text-cyan-400 text-glow group-hover:scale-105 transition-transform duration-300 inline-block">
                      {s.value}
                    </span>
                    <span className="font-mono text-sm text-cyan-500/70 mb-1.5">{s.unit}</span>
                  </div>
                  <div className="font-body font-semibold text-white mb-1 text-sm tracking-wide uppercase">{s.label}</div>
                  <div className="font-body text-slate-500 text-sm">{s.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── HOW IT WORKS ── */}
        <section id="process" className="py-28 relative">
          <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />
          <div className="max-w-7xl mx-auto px-6 relative z-10">
            <div className="mb-16">
              <p className="font-mono text-xs text-cyan-400 tracking-widest uppercase mb-3">The Science</p>
              <h2 className="font-display text-5xl md:text-6xl tracking-wider">HOW IT WORKS</h2>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {STEPS.map((step, i) => (
                <div
                  key={step.num}
                  className="group relative p-8 border border-slate-800 hover:border-cyan-400/40 transition-all duration-400 rounded-sm"
                >
                  {/* Step number */}
                  <div className="font-display text-7xl text-slate-800 group-hover:text-cyan-400/20 transition-colors duration-300 leading-none mb-4">
                    {step.num}
                  </div>

                  {/* Icon */}
                  <div className="text-3xl mb-4">{step.icon}</div>

                  <h3 className="font-display text-2xl tracking-wider text-white mb-3">{step.title}</h3>
                  <p className="font-body text-slate-400 leading-relaxed text-sm">{step.desc}</p>

                  {/* Connector line */}
                  {i < STEPS.length - 1 && (
                    <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-px bg-gradient-to-r from-cyan-400/50 to-transparent z-20" />
                  )}

                  {/* Hover glow */}
                  <div className="absolute inset-0 bg-cyan-400/0 group-hover:bg-cyan-400/3 transition-all duration-400 rounded-sm pointer-events-none" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── APPLICATIONS ── */}
        <section id="applications" className="py-24 bg-slate-900/40">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
              <div>
                <p className="font-mono text-xs text-cyan-400 tracking-widest uppercase mb-3">Use Cases</p>
                <h2 className="font-display text-5xl md:text-6xl tracking-wider">SECTORS</h2>
              </div>
              <p className="font-body text-slate-400 max-w-sm text-sm leading-relaxed">
                Hydrogen isn't just for cars — it's the backbone of a complete clean energy system
                across every major industry.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {SECTORS.map((sector) => (
                <div
                  key={sector.name}
                  className="group flex items-center gap-5 p-6 border border-slate-800 hover:border-cyan-400/40 rounded-sm transition-all duration-300 cursor-default hover:bg-cyan-400/3"
                >
                  <div className="text-3xl w-12 text-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                    {sector.icon}
                  </div>
                  <div>
                    <div className="font-body font-semibold text-white text-sm mb-0.5 tracking-wide">{sector.name}</div>
                    <div className="font-body text-slate-500 text-xs">{sector.detail}</div>
                  </div>
                  <div className="ml-auto text-cyan-400/0 group-hover:text-cyan-400/70 transition-colors duration-300 text-lg">→</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── FUTURE ── */}
        <section id="future" className="py-28 relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent" />

          {/* Large background H2 text */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
            <span className="font-display text-[20rem] text-slate-900/50 leading-none">H₂</span>
          </div>

          <div className="max-w-7xl mx-auto px-6 relative z-10">
            <div className="max-w-2xl">
              <p className="font-mono text-xs text-cyan-400 tracking-widest uppercase mb-4">The Road Ahead</p>
              <h2 className="font-display text-5xl md:text-7xl tracking-wider leading-none mb-8">
                2030 &<br />
                <span className="text-cyan-400">BEYOND</span>
              </h2>

              <div className="space-y-6 mb-10">
                {[
                  { year: "2025", milestone: "Green hydrogen achieves price parity with fossil fuels in major markets." },
                  { year: "2027", milestone: "Over 500 hydrogen refuelling stations operational across Europe and Asia." },
                  { year: "2030", milestone: "Hydrogen accounts for 10% of global energy supply — 150 Mt per year." },
                  { year: "2050", milestone: "Net-zero ambition: hydrogen powers 20% of final energy demand worldwide." },
                ].map((item) => (
                  <div key={item.year} className="flex gap-6 group">
                    <div className="font-mono text-xs text-cyan-400/70 w-10 pt-0.5 flex-shrink-0 group-hover:text-cyan-400 transition-colors">
                      {item.year}
                    </div>
                    <div className="flex-1 border-l border-slate-700 group-hover:border-cyan-400/40 pl-6 pb-6 transition-colors duration-300">
                      <p className="font-body text-slate-300 text-sm leading-relaxed">{item.milestone}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── CTA / CONTACT ── */}
        <section id="contact" className="py-24 bg-gradient-to-b from-slate-900/60 to-slate-950 relative">
          <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" />
          <div className="max-w-3xl mx-auto px-6 text-center relative z-10">
            <div className="w-16 h-16 rounded-full molecule-orb glow-cyan flex items-center justify-center mx-auto mb-8">
              <span className="font-display text-2xl text-cyan-400">H₂</span>
            </div>

            <h2 className="font-display text-5xl md:text-6xl tracking-wider mb-6">
              JOIN THE<br />
              <span className="text-cyan-400 text-glow">HYDROGEN ERA</span>
            </h2>

            <p className="font-body text-slate-400 leading-relaxed mb-10 max-w-md mx-auto">
              Whether you're an enterprise, researcher, or investor — the clean energy transition starts here.
              Let's build the future together.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <input
                type="email"
                placeholder="your@email.com"
                className="px-5 py-3.5 bg-slate-900 border border-slate-700 focus:border-cyan-400/60 outline-none rounded-sm font-body text-sm text-white placeholder-slate-600 w-full sm:w-72 transition-colors duration-200"
              />
              <button className="px-8 py-3.5 bg-cyan-400 text-slate-950 font-body font-semibold text-sm rounded-sm hover:bg-cyan-300 transition-colors duration-200 tracking-wide whitespace-nowrap">
                Get Early Access
              </button>
            </div>

            <p className="font-mono text-xs text-slate-600 mt-4 tracking-wide">
              No spam. No noise. Just hydrogen.
            </p>
          </div>
        </section>

        {/* ── FOOTER ── */}
        <footer className="border-t border-slate-800/60 py-8">
          <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 rounded-full bg-cyan-400/20 border border-cyan-400/30 flex items-center justify-center">
                <span className="text-cyan-400 font-display text-xs">H</span>
              </div>
              <span className="font-display text-sm tracking-widest text-slate-500">HYDROCORE</span>
            </div>
            <p className="font-mono text-xs text-slate-600 tracking-wide">
              © 2026 HydroCore. Powering the zero-emission future.
            </p>
            <div className="flex gap-6">
              {["Privacy", "Terms", "Contact"].map((link) => (
                <a key={link} href="#" className="font-body text-xs text-slate-600 hover:text-cyan-400 transition-colors duration-200">
                  {link}
                </a>
              ))}
            </div>
          </div>
        </footer>
      </main>
    </>
  );
}
