import { motion } from "framer-motion";
import SectionLabel from "./SectionLabel";

const testimonials = [
  {
    quote:
      "The website they built became our best-performing sales tool. Inbound leads increased by 3× in the first quarter after launch.",
    name: "Rohan Kapoor",
    role: "Founder, Novu Technologies",
    initials: "RK",
  },
  {
    quote:
      "We've worked with three agencies before Meridian. The difference is that they think like business owners, not just designers.",
    name: "Priya Shetty",
    role: "CEO, Verdant Organics",
    initials: "PS",
  },
  {
    quote:
      "Professional, precise, and genuinely invested in outcomes. Our rebrand positioned us to close deals we were previously losing to larger firms.",
    name: "Arjun Mehta",
    role: "Managing Partner, Aurum Legal",
    initials: "AM",
  },
];

const row1 = [...testimonials, ...testimonials];
const row2 = [...testimonials].reverse();
const row2Loop = [...row2, ...row2];

function TestimonialCard({ quote, name, role, initials }) {
  return (
    <div
      className="
        w-[300px]
        sm:w-[360px]
        lg:w-[420px]

        p-6
        sm:p-8
        lg:p-10

        flex
        flex-col
        flex-shrink-0

        border-r
        border-white/10
      "
      style={{ background: "#141414" }}
    >
      <blockquote
        className="
          relative
          pt-5
          sm:pt-6

          font-serif
          italic
          font-light

          text-[0.95rem]
          sm:text-[1rem]
          lg:text-[1.0625rem]

          text-cream
          leading-[1.7]

          mb-8
        "
      >
        <span
          className="
            absolute
            top-0
            left-0

            font-serif
            text-4xl
            sm:text-5xl

            text-gold
            leading-none
            not-italic
          "
          aria-hidden="true"
        >
          &ldquo;
        </span>

        {quote}
      </blockquote>

      <div className="flex items-center gap-3.5 mt-auto">
        <div
          className="
            w-8 h-8
            sm:w-9 sm:h-9

            rounded-full
            border border-white/12

            flex items-center justify-center

            text-[0.7rem]
            sm:text-[0.75rem]

            font-medium
            text-muted
            tracking-[0.04em]
          "
          style={{ background: "#1c1c1c" }}
        >
          {initials}
        </div>

        <div>
          <div className="text-[0.82rem] sm:text-[0.875rem] font-medium text-cream mb-0.5">
            {name}
          </div>

          <div className="text-[0.7rem] sm:text-[0.75rem] text-muted">
            {role}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="py-20 sm:py-24 lg:py-28 border-t overflow-hidden  sm:px-6
        md:px-8
        lg:px-12"
      style={{
        background: "#141414",
        borderColor: "rgba(255,255,255,0.07)",
      }}
    >
      <div className="px-5 sm:px-8 md:px-12 lg:px-16">
        <SectionLabel>Client voices</SectionLabel>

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
          Results measured in revenue,
          <br className="hidden sm:block" />
          <span className="sm:hidden"> </span>
          not just reviews.
        </h2>
      </div>

      {/* Row 1 */}
      <div className="overflow-hidden mb-4 sm:mb-6">
        <motion.div
          className="flex w-max"
          animate={{ x: ["-50%", "0%"] }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          {row1.map((item, index) => (
            <TestimonialCard key={`top-${index}`} {...item} />
          ))}
        </motion.div>
      </div>

      {/* Row 2 */}
      <div className="overflow-hidden">
        <motion.div
          className="flex w-max"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          {row2Loop.map((item, index) => (
            <TestimonialCard key={`bottom-${index}`} {...item} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
