import { motion } from "framer-motion";

const messages = [
  "NOW BOOKING Q3 2026",
  "WEB MOBILE UI SYSTEMS",
  "HIGH PERFORMANCE PRODUCTS",
  "LIMITED AVAILABILITY",
];

const loop = [...messages, ...messages];

const splitText = (text) => text.split("");

export default function LeftTicker() {
  return (
    <div
      className="
        fixed left-0 top-0 z-50
        h-screen w-12
        bg-black/80 backdrop-blur-xl
        border-r border-white/10
        overflow-hidden
      "
    >
      <motion.div
        className="flex flex-col items-center"
        animate={{ y: ["0%", "-50%"] }}
        transition={{
          duration: 14,
          ease: "linear",
          repeat: Infinity,
        }}
      >
        {loop.map((msg, i) => (
          <div key={i} className="flex flex-col items-center py-6">
            {splitText(msg).map((char, idx) => (
              <span
                key={idx}
                className="
                  text-[10px]
                  leading-[12px]
                  tracking-[0.2em]
                  uppercase
                  text-white/30
                "
              >
                {char === " " ? "\u00A0" : char}
              </span>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  );
}
