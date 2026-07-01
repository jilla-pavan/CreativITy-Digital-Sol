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

        px-4
        sm:px-6
        md:px-8
        lg:px-12

        pt-24
        sm:pt-28
        md:pt-32
        lg:pt-36

        pb-16
        sm:pb-20
        lg:pb-24
      "
    >
      {/* ================= BACKGROUND ================= */}

      <div className="absolute inset-0 -z-30">
        <img
          src={heroImage}
          alt=""
          className="
            w-full
            h-full
            object-cover
            object-center
            scale-[1.08]
            select-none
            pointer-events-none
          "
        />
      </div>

      <div className="absolute inset-0 -z-20 bg-black/72" />

      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(circle at center, rgba(0,0,0,0.15) 0%, rgba(0,0,0,0.92) 80%)",
        }}
      />

      {/* GOLD GLOW */}
      <div
        className="
          absolute
          left-1/2
          top-[35%]
          -translate-x-1/2
          -z-10

          w-[320px]
          h-[320px]

          sm:w-[450px]
          sm:h-[450px]

          lg:w-[600px]
          lg:h-[600px]

          blur-[90px]
          sm:blur-[120px]
          lg:blur-[140px]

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
            mb-6
            sm:mb-8

            flex items-center justify-center
            gap-2 sm:gap-4

            text-[9px]
            sm:text-[10px]
            md:text-[11px]

            uppercase
            tracking-[0.25em]
            sm:tracking-[0.4em]

            text-[#B99A5E]
          "
        >
          <span className="h-px w-6 sm:w-10 bg-[#B99A5E]/50" />

          <span className="text-center">Web • Mobile • AI Solutions</span>

          <span className="h-px w-6 sm:w-10 bg-[#B99A5E]/50" />
        </motion.div>

        {/* HEADING */}
        <motion.h1
          {...fade(0.2)}
          className="
            mx-auto
            max-w-6xl

            text-center
            font-serif
            font-extralight

            leading-[0.95]
            tracking-[-0.05em]

            text-[2.7rem]
            sm:text-[3.8rem]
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
            mx-auto
            mt-8
            sm:mt-10

            max-w-[700px]

            px-2
            sm:px-0

            text-center

            text-[14px]
            sm:text-[15px]
            lg:text-[18px]

            leading-7
            sm:leading-8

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
            mt-10
            sm:mt-14

            flex
            flex-col
            sm:flex-row

            items-center
            justify-center

            gap-4
            sm:gap-5
          "
        >
          <button
            onClick={() => scroll("#portfolio")}
            className="
              group

              w-full
              sm:w-auto

              bg-[#F5F0E8]
              text-black

              px-8
              sm:px-10

              py-4

              text-[10px]
              sm:text-[11px]

              font-medium
              uppercase

              tracking-[0.25em]
              sm:tracking-[0.3em]

              transition-all
              duration-300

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
                  transition-transform
                  duration-300

                  group-hover:translate-x-1
                  group-hover:-translate-y-1
                "
              />
            </span>
          </button>

          <button
            onClick={() => scroll("#contact")}
            className="
              w-full
              sm:w-auto

              border
              border-[#B99A5E]/25

              px-8
              sm:px-10

              py-4

              text-[10px]
              sm:text-[11px]

              uppercase

              tracking-[0.25em]
              sm:tracking-[0.3em]

              text-[#E8D9B8]

              transition-all
              duration-300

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
            mt-14
            sm:mt-20

            flex
            flex-wrap

            justify-center
            items-center

            gap-x-5
            sm:gap-x-8

            gap-y-3
            sm:gap-y-4
          "
        >
          {SERVICES.map((service) => (
            <div key={service} className="flex items-center gap-2 sm:gap-3">
              <span className="h-px w-3 sm:w-4 bg-[#B99A5E]/30" />

              <span
                className="
                  text-[9px]
                  sm:text-[11px]

                  uppercase

                  tracking-[0.18em]
                  sm:tracking-[0.24em]

                  text-white/45
                "
              >
                {service}
              </span>
            </div>
          ))}
        </motion.div>

        {/* MACBOOK */}
        <motion.div
          {...fade(0.8)}
          className="
            mx-auto

            mt-16
            sm:mt-20
            lg:mt-28
            xl:mt-32

            max-w-6xl
          "
        >
          <MacBook />
        </motion.div>
      </div>

      {/* SCROLL INDICATOR */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 1 }}
        className="
          absolute
          bottom-8
          left-1/2

          hidden
          xl:flex

          -translate-x-1/2

          flex-col
          items-center
          gap-4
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
