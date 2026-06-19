type Collection = { name: string; desc: string }
type Stat = { value: string; label: string }

const COLLECTIONS: Collection[] = [
  { name: "Aurora", desc: "Solitaire engagement rings built around a single flawless stone." },
  { name: "Eclat", desc: "High-jewelry necklaces that catch light from every angle." },
  { name: "Lumen", desc: "Everyday fine pieces in 18-karat recycled gold." },
]

const STATS: Stat[] = [
  { value: "1908", label: "maison founded" },
  { value: "120+", label: "master artisans" },
  { value: "57", label: "facets per brilliant cut" },
  { value: "100%", label: "traceable stones" },
]

export function Sections() {
  return (
    <div className="w-screen text-[#f5efe2]">
      <section className="flex h-screen w-screen flex-col items-center justify-center px-8 text-center">
        <p className="mb-5 text-xs uppercase tracking-[0.4em] text-amber-200/70">LUMIERE · Maison de Haute Joaillerie</p>
        <h1 className="font-serif text-6xl leading-[1.05] tracking-tight md:text-8xl">Light, crystallized.</h1>
        <p className="mt-7 max-w-xl text-lg text-white/55">
          Rare stones, cut by hand, set in timeless gold - jewelry made to be treasured for generations.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <button className="rounded-full bg-amber-100 px-7 py-3 font-medium text-black transition hover:bg-amber-50">
            Explore collections
          </button>
          <button className="rounded-full border border-white/20 px-7 py-3 font-medium text-white backdrop-blur transition hover:bg-white/10">
            Book an atelier visit
          </button>
        </div>
      </section>

      <section className="flex h-screen w-screen items-center px-8 md:px-20">
        <div className="max-w-lg">
          <p className="mb-4 text-xs uppercase tracking-[0.4em] text-amber-200/70">Since 1908</p>
          <h2 className="font-serif text-4xl leading-tight md:text-6xl">
            A century devoted to a single pursuit: perfection.
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-white/55">
            Founded in Paris and still family-led, LUMIERE has spent four generations refining the
            quiet art of turning rough crystal into enduring light.
          </p>
        </div>
      </section>

      <section className="flex h-screen w-screen items-center justify-end px-8 md:px-20">
        <div className="max-w-lg text-right">
          <p className="mb-4 text-xs uppercase tracking-[0.4em] text-amber-200/70">The art of the cut</p>
          <h2 className="font-serif text-4xl leading-tight md:text-6xl">57 facets. One uncompromising standard.</h2>
          <ul className="mt-8 space-y-4 text-white/60">
            <li>Each stone is studied for weeks before the first cut is made.</li>
            <li>Master cutters work to a tolerance finer than a human hair.</li>
            <li>Every facet is polished to a flawless mirror brilliance.</li>
          </ul>
        </div>
      </section>

      <section className="flex h-screen w-screen flex-col justify-center px-8 md:px-20">
        <p className="mb-4 text-xs uppercase tracking-[0.4em] text-amber-200/70">Signature collections</p>
        <h2 className="font-serif text-4xl md:text-5xl">Three ways to wear the light.</h2>
        <div className="mt-12 grid max-w-5xl gap-6 md:grid-cols-3">
          {COLLECTIONS.map((c) => (
            <div
              key={c.name}
              className="rounded-2xl border border-white/10 bg-white/5 p-7 backdrop-blur-md transition hover:border-amber-200/40"
            >
              <h3 className="font-serif text-2xl text-amber-100">{c.name}</h3>
              <p className="mt-3 text-white/55">{c.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="flex h-screen w-screen flex-col items-center justify-center px-8 text-center">
        <p className="mb-4 text-xs uppercase tracking-[0.4em] text-amber-200/70">Provenance</p>
        <h2 className="font-serif text-4xl md:text-6xl">Beautiful, and beautifully sourced.</h2>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/55">
          Every stone is conflict-free and fully traceable from mine to setting, and all our gold is
          100% recycled - luxury that never costs the earth.
        </p>
      </section>

      <section className="flex h-screen w-screen flex-col items-center justify-center px-8">
        <p className="mb-12 text-xs uppercase tracking-[0.4em] text-amber-200/70">The house in numbers</p>
        <div className="grid w-full max-w-5xl grid-cols-2 gap-8 md:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label} className="text-center">
              <div className="font-serif text-5xl text-amber-100 md:text-6xl">{s.value}</div>
              <div className="mt-3 text-sm text-white/50">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="flex h-screen w-screen flex-col items-center justify-center px-8 text-center">
        <blockquote className="max-w-3xl font-serif text-3xl leading-snug md:text-5xl">
          "The most luminous diamonds in the world."
        </blockquote>
        <p className="mt-6 text-white/50">- Vogue</p>
        <p className="mt-16 text-xs uppercase tracking-[0.4em] text-white/40">As seen in</p>
        <div className="mt-5 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 font-serif text-lg text-white/70">
          <span>Vogue</span>
          <span>Harper's Bazaar</span>
          <span>Robb Report</span>
          <span>FT How To Spend It</span>
        </div>
      </section>

      <section className="flex h-screen w-screen flex-col justify-between px-8 pb-12 pt-32 md:px-20">
        <div className="flex flex-1 flex-col items-center justify-center text-center">
          <h2 className="max-w-3xl font-serif text-4xl md:text-6xl">Begin your commission.</h2>
          <p className="mt-5 max-w-xl text-white/55">
            Sit with a master jeweler and design a piece that is entirely, only yours.
          </p>
          <button className="mt-9 rounded-full bg-gradient-to-r from-amber-200 to-yellow-100 px-9 py-4 text-lg font-semibold text-black transition hover:opacity-90">
            Book a private appointment
          </button>
        </div>
        <div className="flex flex-col items-start justify-between gap-6 border-t border-white/10 pt-8 text-sm text-white/50 md:flex-row md:items-center">
          <span className="font-serif text-lg tracking-[0.25em] text-amber-100">LUMIERE</span>
          <div className="flex gap-8">
            <a href="#">Collections</a>
            <a href="#">Maison</a>
            <a href="#">Atelier</a>
            <a href="#">Contact</a>
          </div>
          <span className="text-white/30">(c) 2026 Lumiere Joaillerie. All rights reserved.</span>
        </div>
      </section>
    </div>
  )
}
