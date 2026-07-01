import { motion, useInView } from "framer-motion";
import { useRef } from "react";

function MiniSite() {
  const services = [
    ["Web Development", "Modern, fast & scalable"],
    ["Mobile Apps", "iOS & Android experiences"],
    ["AI Solutions", "Automation & intelligent systems"],
  ];

  const projects = [
    {
      name: "Healthcare Platform",
      type: "Web Application",
      bg: "linear-gradient(135deg,#111,#1B263B)",
    },
    {
      name: "Food Brand",
      type: "E-Commerce",
      bg: "linear-gradient(135deg,#111,#2D1E14)",
    },
  ];

  return (
    <div className="absolute inset-0 overflow-hidden bg-[#080808]">
      {/* ================= NAVBAR ================= */}

      <div className="flex h-7 items-center justify-between border-b border-white/8 bg-black/95 px-4">
        <span className="font-serif text-[9px] tracking-wide text-[#F5F0E8]">
          CreativITy<span className="text-[#B99A5E]">.</span>
        </span>

        <div className="flex gap-3">
          {["Services", "Work", "Process", "Contact"].map((item) => (
            <span
              key={item}
              className="
                text-[5.5px]
                uppercase
                tracking-[0.18em]
                text-[#555]
              "
            >
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* ================= HERO ================= */}

      <div className="bg-gradient-to-b from-[#0D0D0D] to-[#090909] px-4 py-4">
        <div
          className="
            mb-2
            font-serif
            text-[14px]
            font-light
            leading-[1.1]
            text-[#F5F0E8]
          "
        >
          We create digital
          <br />
          <span className="italic text-[#B99A5E]">experiences</span>
          <br />
          that drive growth.
        </div>

        <div
          className="
            mb-3
            max-w-[180px]
            text-[5.5px]
            leading-relaxed
            text-[#666]
          "
        >
          Premium websites, mobile applications, and AI-powered systems built
          for ambitious businesses.
        </div>

        <div className="flex gap-2">
          <div
            className="
              bg-[#F5F0E8]
              px-3
              py-1

              text-[5px]
              uppercase
              tracking-[0.14em]
              text-black
            "
          >
            View Work
          </div>

          <div
            className="
              border
              border-white/15

              px-3
              py-1

              text-[5px]
              uppercase
              tracking-[0.14em]
              text-[#777]
            "
          >
            Start Project
          </div>
        </div>
      </div>

      {/* ================= SERVICES ================= */}

      <div className="border-t border-white/6 bg-[#090909] px-4 py-3">
        <div
          className="
            mb-2
            text-[5px]
            uppercase
            tracking-[0.18em]
            text-[#B99A5E]
          "
        >
          Services
        </div>

        <div className="grid grid-cols-3 gap-1.5">
          {services.map(([title, desc]) => (
            <div
              key={title}
              className="
                border
                border-white/7
                bg-white/[0.03]
                p-1.5
              "
            >
              <div className="mb-0.5 text-[5.5px] text-[#E8E3DA]">{title}</div>

              <div className="text-[4.5px] leading-[1.4] text-[#555]">
                {desc}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ================= PORTFOLIO ================= */}

      <div className="border-t border-white/6 bg-[#0A0A0A] px-4 py-3">
        <div
          className="
            mb-2
            text-[5px]
            uppercase
            tracking-[0.18em]
            text-[#B99A5E]
          "
        >
          Selected Work
        </div>

        <div className="grid grid-cols-2 gap-2">
          {projects.map((project) => (
            <div
              key={project.name}
              className="
                aspect-video
                border
                border-white/5
                p-2
              "
              style={{
                background: project.bg,
              }}
            >
              <div className="text-[5.5px] text-[#F5F0E8]">{project.name}</div>

              <div className="mt-1 text-[4.5px] text-[#777]">
                {project.type}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ================= STATS ================= */}

      <div className="border-t border-white/6 px-4 py-2.5">
        <div className="flex items-center justify-between">
          {[
            ["50+", "Projects"],
            ["20+", "Clients"],
            ["AI", "Automation"],
          ].map(([value, label]) => (
            <div key={label} className="text-center">
              <div className="text-[7px] text-[#F5F0E8]">{value}</div>

              <div
                className="
                  mt-0.5
                  text-[4px]
                  uppercase
                  tracking-[0.12em]
                  text-[#555]
                "
              >
                {label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function MacBook() {
  const ref = useRef(null);

  const isInView = useInView(ref, {
    once: true,
    amount: 0.65,
  });

  return (
    <div
      ref={ref}
      className="
        flex
        w-full
        justify-center
        items-center
      "
    >
      <motion.div
        className="
          w-full
          max-w-[760px]
        "
        initial={{
          opacity: 0,
          y: 120,
          scale: 0.9,
        }}
        animate={
          isInView
            ? {
                opacity: 1,
                y: 0,
                scale: 1,
              }
            : {}
        }
        transition={{
          duration: 1.3,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        {/* SCREEN / LID */}
        <motion.div
          initial={{
            rotateX: -90,
            transformOrigin: "bottom center",
          }}
          animate={
            isInView
              ? {
                  rotateX: -8,
                }
              : {}
          }
          transition={{
            duration: 1.6,
            delay: 0.15,
            ease: [0.22, 1, 0.36, 1],
          }}
          style={{
            transformPerspective: 2400,
          }}
          className="
            relative
            w-full
            border
            border-b-0
            border-[#333]
            px-4
            pt-3
            rounded-t-xl
          "
        >
          {/* notch */}
          <div
            className="
              absolute
              left-1/2
              top-0
              z-10
              h-5
              w-24
              -translate-x-1/2
              rounded-b-xl
              border
              border-t-0
              border-[#333]
              bg-[#1a1a1a]
            "
          />

          <div
            className="
              relative
              overflow-hidden
              rounded-md
              border
              border-[#111]
            "
            style={{
              aspectRatio: "16/10",
              background: "#080808",
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-b from-[#141414]/95 to-[#0a0a0a]/98" />

            <MiniSite />
          </div>
        </motion.div>

        {/* BASE */}
        <motion.div
          initial={{
            scaleX: 0.95,
            opacity: 0,
          }}
          animate={
            isInView
              ? {
                  scaleX: 1,
                  opacity: 1,
                }
              : {}
          }
          transition={{
            duration: 1,
            delay: 0.4,
          }}
          className="
            relative
            flex
            h-[18px]
            items-center
            justify-center
            rounded-b-xl
            border
            border-t-0
            border-[#333]
          "
          style={{
            background: "linear-gradient(180deg,#252525 0%,#1c1c1c 100%)",
          }}
        >
          <div
            className="
              absolute
              bottom-0
              h-[3px]
              w-16
              border
              border-[#2a2a2a]
            "
            style={{
              background: "linear-gradient(180deg,#2a2a2a,#1a1a1a)",
            }}
          />
        </motion.div>
      </motion.div>
    </div>
  );
}
