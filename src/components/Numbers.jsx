import { motion } from "framer-motion";
import { useReveal } from "../hooks/useReveal";

const stats = [
  { val: "100", sup: "+", label: "Projects delivered" },
  { val: "98", sup: "%", label: "Client retention rate" },
  { val: "4", sup: "+", label: "Years in practice" },
  { val: "2.4", sup: "×", label: "Average conversion lift" },
];

export default function Numbers() {
  const { ref, visible } = useReveal();

  return (
    <section
      id="numbers"
      className="
        bg-black

        py-16
        sm:py-20
        lg:py-24

        px-4
        sm:px-6
        md:px-8
        lg:px-12

        border-t
        border-b
      "
      style={{
        borderColor: "rgba(255,255,255,0.07)",
      }}
    >
      <div
        ref={ref}
        className="
          grid
          grid-cols-1
          sm:grid-cols-2
          xl:grid-cols-4
        "
        style={{
          gap: "1px",
          background: "rgba(255,255,255,0.07)",
          border: "1px solid rgba(255,255,255,0.07)",
        }}
      >
        {stats.map(({ val, sup, label }, i) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, y: 16 }}
            animate={visible ? { opacity: 1, y: 0 } : {}}
            transition={{
              duration: 0.6,
              delay: i * 0.1,
            }}
            className="
              bg-black

              px-6
              sm:px-8
              lg:px-10

              py-8
              sm:py-10
              lg:py-12

              min-h-[160px]
              sm:min-h-[180px]

              flex
              flex-col
              justify-center
            "
          >
            <div
              className="
                font-serif
                font-light
                text-cream
                leading-none

                mb-3

                text-[2.5rem]
                sm:text-[3rem]
                lg:text-[3.75rem]
              "
            >
              {val}

              {sup && (
                <sup
                  className="
                    text-[0.45em]
                    text-gold
                    align-top
                    pt-[0.3em]
                    mr-[0.1em]
                  "
                >
                  {sup}
                </sup>
              )}
            </div>

            <div
              className="
                text-[0.8rem]
                sm:text-[0.8125rem]

                text-muted
                font-light

                leading-relaxed
                tracking-[0.03em]

                max-w-[180px]
              "
            >
              {label}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
