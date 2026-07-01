import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import MacBook from "./MacBook";
import heroImage from "../assets/hero-sec-bg.png";

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.25 },
  transition: {
    duration: 0.9,
    delay,
    ease: [0.22, 1, 0.36, 1],
  },
});

const SERVICES = [
  "Web Development",
  "Mobile Apps",
  "AI Solutions",
  "UI/UX Design",
];

export default function Hero() {
  const scroll = (selector) => {
    document.querySelector(selector)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <section
      id="hero"
      className="
        relative
        min-h-screen
        overflow-hidden
        px-6 sm:px-8 lg:px-12
        pt-28 md:pt-32 lg:pt-36
        pb-24
      "
    >
      {/* ================= BACKGROUND ================= */}

      {/* IMAGE */}
      <div className="absolute inset-0 -z-30">
        <img
          src={heroImage}
          alt=""
          className="
            w-full
            h-full
            object-cover
            object-center
            scale-[1.06]
            select-none
            pointer-events-none
          "
        />
      </div>

      {/* DARK BASE */}
      <div className="absolute inset-0 -z-20 bg-black/70" />

      {/* CINEMATIC DEPTH GRADIENT */}
      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(circle at center, rgba(0,0,0,0.15) 0%, rgba(0,0,0,0.92) 80%)",
        }}
      />

      {/* GOLD LIGHT (CONTROLLED FOCUS) */}
      <div
        className="
          absolute
          left-1/2
          top-[38%]
          -translate-x-1/2
          -z-10
          w-[600px]
          h-[600px]
          blur-[140px]
          opacity-40
        "
        style={{
          background:
            "radial-gradient(circle, rgba(185,154,94,0.18) 0%, transparent 70%)",
        }}
      />

      {/* ================= CONTENT ================= */}

      <div className="mx-auto max-w-7xl">
        {/* EYEBROW */}
        <motion.div
          {...fade(0.1)}
          className="
            mb-8
            flex items-center justify-center gap-4
            text-[10px] sm:text-[11px]
            uppercase tracking-[0.4em]
            text-[#B99A5E]
          "
        >
          <span className="h-px w-10 bg-[#B99A5E]/50" />
          <span className="text-center">Web • Mobile • AI Solutions</span>
          <span className="h-px w-10 bg-[#B99A5E]/50" />
        </motion.div>

        {/* HEADING */}
        <motion.h1
          {...fade(0.2)}
          className="
            mx-auto max-w-6xl
            text-center
            font-serif font-extralight
            leading-[0.94]
            tracking-[-0.05em]
            text-[3rem]
            sm:text-[4rem]
            md:text-[5rem]
            lg:text-[6rem]
            xl:text-[6.8rem]
          "
        >
          We create digital
          <br />
          <span className="italic text-[#B99A5E]">experiences</span>
          <br />
          that build trust,
          <br />
          drive growth.
        </motion.h1>

        {/* DESCRIPTION */}
        <motion.p
          {...fade(0.35)}
          className="
            mx-auto mt-10
            max-w-[700px]
            text-center
            text-[15px] sm:text-[16px] lg:text-[18px]
            leading-8
            text-white/65
          "
        >
          CreativITy Digital Solutions crafts premium websites, mobile
          applications, and AI-powered products that help ambitious businesses
          launch, scale, and stand apart.
        </motion.p>

        {/* BUTTONS */}
        <motion.div
          {...fade(0.5)}
          className="
            mt-14
            flex flex-col sm:flex-row
            items-center justify-center
            gap-5
          "
        >
          <button
            onClick={() => scroll("#portfolio")}
            className="
              group
              w-full sm:w-auto
              bg-[#F5F0E8]
              text-black
              px-10 py-4
              text-[11px] font-medium
              uppercase tracking-[0.3em]
              transition-all duration-300
              hover:bg-[#E8E0D2]
              hover:-translate-y-[2px]
            "
            style={{
              clipPath:
                "polygon(14px 0%,100% 0%,100% calc(100% - 14px),calc(100% - 14px) 100%,0% 100%,0% 14px)",
            }}
          >
            <span className="flex items-center justify-center gap-3">
              View Our Work
              <ArrowUpRight
                size={14}
                className="
                  transition-transform duration-300
                  group-hover:translate-x-1
                  group-hover:-translate-y-1
                "
              />
            </span>
          </button>

          <button
            onClick={() => scroll("#contact")}
            className="
              w-full sm:w-auto
              border border-[#B99A5E]/25
              px-10 py-4
              text-[11px] uppercase tracking-[0.3em]
              text-[#E8D9B8]
              transition-all duration-300
              hover:border-[#B99A5E]/60
              hover:bg-[#B99A5E]/10
              hover:-translate-y-[2px]
            "
            style={{
              clipPath:
                "polygon(14px 0%,100% 0%,100% calc(100% - 14px),calc(100% - 14px) 100%,0% 100%,0% 14px)",
            }}
          >
            Get A Proposal
          </button>
        </motion.div>

        {/* SERVICES */}
        <motion.div
          {...fade(0.65)}
          className="
            mt-20
            flex flex-wrap justify-center items-center
            gap-x-8 gap-y-4
          "
        >
          {SERVICES.map((service) => (
            <div key={service} className="flex items-center gap-3">
              <span className="h-px w-4 bg-[#B99A5E]/30" />
              <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.24em] text-white/45">
                {service}
              </span>
            </div>
          ))}
        </motion.div>

        {/* MACBOOK */}
        <motion.div {...fade(0.8)} className="mx-auto mt-24 lg:mt-32 max-w-6xl">
          <MacBook />
        </motion.div>
      </div>

      {/* SCROLL INDICATOR */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 1 }}
        className="
          absolute bottom-10 left-1/2
          hidden lg:flex
          -translate-x-1/2
          flex-col items-center gap-4
        "
      >
        <span className="text-[10px] uppercase tracking-[0.4em] text-[#B99A5E]/70">
          Scroll
        </span>

        <div
          className="h-14 w-px"
          style={{
            background:
              "linear-gradient(180deg, transparent 0%, rgba(185,154,94,.7) 100%)",
          }}
        />
      </motion.div>
    </section>
  );
}
