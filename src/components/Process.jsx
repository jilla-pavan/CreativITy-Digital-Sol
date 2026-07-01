import { motion } from "framer-motion";
import { useReveal } from "../hooks/useReveal";
import SectionLabel from "./SectionLabel";

const steps = [
  {
    num: "01",
    title: "Discovery",
    body: "We map your audience, competitors, and conversion goals before opening a design tool. The brief is the blueprint.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="w-4 h-4 sm:w-[18px] sm:h-[18px] stroke-muted"
        strokeWidth="1.5"
        fill="none"
      >
        <circle cx="12" cy="12" r="3" />
        <path d="M12 2v3M12 19v3M4.22 4.22l2.12 2.12M17.66 17.66l2.12 2.12M2 12h3M19 12h3M4.22 19.78l2.12-2.12M17.66 6.34l2.12-2.12" />
      </svg>
    ),
  },
  {
    num: "02",
    title: "Design",
    body: "High-fidelity mockups grounded in business logic. You approve every screen before development begins — no surprises.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="w-4 h-4 sm:w-[18px] sm:h-[18px] stroke-muted"
        strokeWidth="1.5"
        fill="none"
      >
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="M3 9h18M9 21V9" />
      </svg>
    ),
  },
  {
    num: "03",
    title: "Development",
    body: "Pixel-perfect implementation on modern infrastructure. Fast by default, secure by design, and built to scale with your growth.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="w-4 h-4 sm:w-[18px] sm:h-[18px] stroke-muted"
        strokeWidth="1.5"
        fill="none"
      >
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    ),
  },
  {
    num: "04",
    title: "Growth",
    body: "Launch is the beginning. We monitor, iterate, and optimize based on real user data — turning your website into a compounding asset.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="w-4 h-4 sm:w-[18px] sm:h-[18px] stroke-muted"
        strokeWidth="1.5"
        fill="none"
      >
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
      </svg>
    ),
  },
];

export default function Process() {
  const { ref, visible } = useReveal();

  return (
    <section
      id="process"
      className="
        py-20
        sm:py-24
        lg:py-28

        px-4
        sm:px-6
        md:px-8
        lg:px-12
      "
      style={{ background: "#1c1c1c" }}
    >
      <div className="px-5 sm:px-8 md:px-12 lg:px-16">
        <SectionLabel>Our expertise</SectionLabel>
        <motion.h2
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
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
          Idea to launch in four precise steps.
        </motion.h2>
      </div>

      <div
        className="
          grid
          grid-cols-1
          sm:grid-cols-2
          xl:grid-cols-4
        "
        style={{
          gap: "1px",
          background: "rgba(255,255,255,0.07)",
        }}
      >
        {steps.map(({ num, title, body, icon }, i) => (
          <motion.div
            key={num}
            initial={{ opacity: 0, y: 20 }}
            animate={visible ? { opacity: 1, y: 0 } : {}}
            transition={{
              duration: 0.6,
              delay: 0.2 + i * 0.1,
            }}
            className="
              relative

              p-6
              sm:p-8
              lg:p-10

              min-h-[300px]
              sm:min-h-[340px]

              flex
              flex-col
            "
            style={{ background: "#1c1c1c" }}
          >
            {/* STEP NUMBER */}
            <span
              className="
                text-[10px]
                sm:text-[11px]

                tracking-[0.14em]
                text-white/12

                mb-6
                sm:mb-8

                block
              "
            >
              {num}
            </span>

            {/* ICON */}
            <div
              className="
                w-9 h-9
                sm:w-10 sm:h-10

                border
                border-white/12

                flex
                items-center
                justify-center

                mb-5
                sm:mb-6

                flex-shrink-0
              "
            >
              {icon}
            </div>

            {/* TITLE */}
            <div
              className="
                text-[0.95rem]
                sm:text-[1rem]

                font-medium
                text-cream

                mb-3

                tracking-[0.01em]
              "
            >
              {title}
            </div>

            {/* BODY */}
            <p
              className="
                text-[0.8rem]
                sm:text-[0.8125rem]

                text-muted
                font-light

                leading-[1.8]

                flex-1
              "
            >
              {body}
            </p>

            {/* DESKTOP CONNECTOR */}
            {i < steps.length - 1 && (
              <div
                className="
                  hidden
                  xl:block

                  absolute
                  top-14
                  right-0

                  w-px
                  h-10

                  opacity-30
                "
                style={{
                  background: "#b8952a",
                }}
              />
            )}
          </motion.div>
        ))}
      </div>
    </section>
  );
}
