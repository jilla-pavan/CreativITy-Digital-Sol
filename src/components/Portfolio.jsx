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
    <div className="absolute inset-0 p-3 sm:p-4 flex flex-col gap-2 opacity-60 pointer-events-none">
      <div className="h-2 rounded-sm w-2/5" style={{ background: accent }} />

      <div
        className="h-2 rounded-sm w-3/5"
        style={{
          background: accent,
          opacity: 0.6,
        }}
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
    <section
      id="portfolio"
      className="
        bg-black

        py-20
        sm:py-24
        lg:py-28

        px-4
        sm:px-6
        md:px-8
        lg:px-12
      "
    >
      {/* HEADER */}
      <div
        className="
          flex
          flex-col
          md:flex-row

          md:items-end
          md:justify-between

          gap-8

          mb-10
          sm:mb-14
        "
      >
        <div className="px-5 sm:px-8 md:px-12 lg:px-16">
          <SectionLabel>Selected work</SectionLabel>

          <h2
            className="
                    font-serif
                    font-light
                    leading-[1.1]
        
                    text-[2rem]
                    sm:text-[2.4rem]
                    lg:text-[2.75rem]
        
                    max-w-full
                    sm:max-w-lg
                    md:max-w-xl
        
                    mb-12
                    lg:mb-16
                  "
          >
            Work that speaks before we do.
            <br className="hidden sm:block" />
            <span className="sm:hidden"> </span>
          </h2>
        </div>
        <a
          href="#"
          className="
            hidden
            md:block

            text-[0.8rem]
            sm:text-[0.8125rem]

            tracking-[0.08em]
            uppercase

            text-muted
            no-underline

            border-b
            border-white/12

            pb-0.5

            hover:text-cream
            hover:border-white/40

            transition-all
            duration-200
          "
        >
          View all projects
        </a>
      </div>

      {/* PROJECT GRID */}
      <div
        className="
          grid
          grid-cols-1
          lg:grid-cols-2
        "
        style={{
          gap: "1px",
          background: "rgba(255,255,255,0.07)",
        }}
      >
        {projects.map(({ tag, title, bg, accent, wireType }) => (
          <div
            key={title}
            className="
              relative
              overflow-hidden
              group
            "
            style={{
              aspectRatio: window.innerWidth < 640 ? "4/3" : "16/9",
              background: "#090909",
            }}
          >
            {/* BACKGROUND */}
            <div
              className="
                absolute
                inset-0

                transition-transform
                duration-700

                group-hover:scale-[1.03]
              "
              style={{ background: bg }}
            >
              <Wireframe accent={accent} type={wireType} />
            </div>

            {/* CONTENT */}
            <div
              className="
                absolute
                inset-0

                flex
                flex-col
                justify-end

                p-5
                sm:p-6
                lg:p-8
              "
              style={{
                background:
                  "linear-gradient(180deg,transparent 30%,rgba(9,9,9,0.88) 100%)",
              }}
            >
              <div
                className="
                  text-[10px]
                  sm:text-[11px]

                  tracking-[0.14em]
                  uppercase

                  text-gold

                  mb-2
                "
              >
                {tag}
              </div>

              <div
                className="
                  font-serif
                  font-normal
                  text-cream
                  leading-tight

                  text-[1.05rem]
                  sm:text-[1.15rem]
                  lg:text-[1.25rem]
                "
              >
                {title}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* MOBILE CTA */}
      <div className="mt-8 md:hidden">
        <a
          href="#"
          className="
            inline-block

            text-[0.75rem]
            uppercase
            tracking-[0.12em]

            text-muted

            border-b
            border-white/12

            pb-1

            no-underline

            hover:text-cream
            hover:border-white/40

            transition-all
          "
        >
          View all projects
        </a>
      </div>
    </section>
  );
}
