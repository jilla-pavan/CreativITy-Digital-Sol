import SectionLabel from "./SectionLabel";

const projects = [
  {
    tag: "SaaS Dashboard",
    title: "Novu Analytics Platform",
    bg: "linear-gradient(135deg,#0f0f14 0%,#141420 100%)",
    accent: "rgba(90,80,160,0.2)",
    wireType: "full",
  },
  {
    tag: "E-Commerce",
    title: "Verdant Skincare Store",
    bg: "linear-gradient(135deg,#0f1410 0%,#141a14 100%)",
    accent: "rgba(40,120,80,0.18)",
    wireType: "grid",
  },
  {
    tag: "Brand + Website",
    title: "Aurum Legal Partners",
    bg: "linear-gradient(135deg,#14100f 0%,#1a1410 100%)",
    accent: "rgba(180,100,30,0.18)",
    wireType: "full",
  },
  {
    tag: "Corporate Rebrand",
    title: "Axiom Infrastructure Group",
    bg: "linear-gradient(135deg,#0f0f14 0%,#0d1014 100%)",
    accent: "rgba(40,80,160,0.18)",
    wireType: "grid",
  },
];

function Wireframe({ accent, type }) {
  return (
    <div className="absolute inset-0 p-4 flex flex-col gap-2 opacity-60 pointer-events-none">
      <div className="h-2 rounded-sm w-2/5" style={{ background: accent }} />
      <div
        className="h-2 rounded-sm w-3/5"
        style={{ background: accent, opacity: 0.6 }}
      />

      {type === "grid" ? (
        <div className="grid grid-cols-2 gap-2 flex-1 mt-2">
          {[0.5, 0.4, 0.6, 0.35].map((op, i) => (
            <div
              key={i}
              className="rounded-sm"
              style={{
                background: accent,
                opacity: op,
              }}
            />
          ))}
        </div>
      ) : (
        <div
          className="flex-1 rounded-sm mt-2"
          style={{
            background: accent,
            opacity: 0.3,
          }}
        />
      )}
    </div>
  );
}

export default function Portfolio() {
  return (
    <section id="portfolio" className="bg-black py-28 px-6 md:px-12">
      <div className="flex items-end justify-between mb-14">
        <div>
          <SectionLabel>Selected work</SectionLabel>

          <h2 className="font-serif text-[clamp(2.25rem,3.5vw,3.25rem)] font-light leading-[1.1]">
            Work that speaks
            <br />
            before we do.
          </h2>
        </div>

        <a
          href="#"
          className="hidden md:block text-[0.8125rem] tracking-[0.08em] uppercase text-muted no-underline border-b border-white/12 pb-0.5 hover:text-cream hover:border-white/40 transition-all duration-200"
        >
          View all projects
        </a>
      </div>

      <div
        className="grid grid-cols-1 md:grid-cols-2"
        style={{
          gap: "1px",
          background: "rgba(255,255,255,0.07)",
        }}
      >
        {projects.map(({ tag, title, bg, accent, wireType }) => (
          <div
            key={title}
            className="relative overflow-hidden"
            style={{
              aspectRatio: "16/9",
              background: "#090909",
            }}
          >
            <div className="absolute inset-0" style={{ background: bg }}>
              <Wireframe accent={accent} type={wireType} />
            </div>

            <div
              className="absolute inset-0 flex flex-col justify-end p-6"
              style={{
                background:
                  "linear-gradient(180deg,transparent 30%,rgba(9,9,9,0.88) 100%)",
              }}
            >
              <div className="text-[0.6875rem] tracking-[0.14em] uppercase text-gold mb-1.5">
                {tag}
              </div>

              <div className="font-serif text-[1.1875rem] font-normal text-cream leading-tight">
                {title}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
