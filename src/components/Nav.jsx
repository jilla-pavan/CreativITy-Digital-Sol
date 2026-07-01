import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";

const links = [
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Process", href: "#process" },
  { label: "Clients", href: "#testimonials" },
  { label: "Team", href: "#team" },
  { label: "Contact", href: "#contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);

    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToSection = (href) => {
    const el = document.querySelector(href);

    if (el) {
      el.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });

      setOpen(false);
    }
  };

  return (
    <>
      <header className="fixed top-7 left-0 right-0 z-50 px-6 lg:px-10">
        <motion.nav
          initial={{ opacity: 0, y: -25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className={`
            mx-auto
            max-w-7xl
            h-[78px]
            px-8 lg:px-12

            flex items-center justify-between

            border border-white/10
            transition-all duration-500

            ${
              scrolled
                ? "bg-black/85 backdrop-blur-3xl shadow-[0_30px_100px_rgba(0,0,0,0.65)]"
                : "bg-black/35 backdrop-blur-xl"
            }
          `}
          style={{
            clipPath:
              "polygon(22px 0%,100% 0%,100% calc(100% - 22px),calc(100% - 22px) 100%,0% 100%,0% 22px)",
          }}
        >
          {/* LOGO */}
          <button
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: "smooth",
              })
            }
            className="flex items-center gap-4 bg-transparent border-none cursor-pointer"
          >
            <div className="flex items-center gap-5">
              <div className="w-8 h-px bg-[#C6A46C]" />

              <div>
                <h1 className="font-serif text-[24px] font-extralight tracking-[0.1em] text-white leading-none">
                  Creativ<span className="text-[#C6A46C]">IT</span>y
                </h1>

                <p className="mt-2 text-[7px] uppercase tracking-[0.5em] text-white/40">
                  Digital Solutions
                </p>
              </div>
            </div>

            <span className="text-[#B89563] text-lg">/</span>
          </button>

          {/* DESKTOP NAV */}
          <ul className="hidden lg:flex items-center gap-8">
            {links.map((item) => (
              <li key={item.href}>
                <button
                  onClick={() => scrollToSection(item.href)}
                  className="
                    group
                    relative
                    bg-transparent
                    border-none
                    cursor-pointer

                    text-[11px]
                    uppercase
                    tracking-[0.35em]
                    font-light

                    text-white/55
                    hover:text-white

                    transition-all
                    duration-500
                  "
                >
                  {item.label}

                  <span
                    className="
                      absolute
                      left-0
                      -bottom-3
                      h-px
                      w-0

                      bg-[#B89563]

                      transition-all
                      duration-500

                      group-hover:w-full
                    "
                  />
                </button>
              </li>
            ))}
          </ul>

          {/* CTA */}
          <button
            onClick={() => scrollToSection("#contact")}
            className="
              hidden lg:flex
              items-center
              gap-3

              px-8
              py-3

              border
              border-[#B89563]/30

              bg-[#F6F1E9]
              text-black

              uppercase
              text-[11px]
              tracking-[0.25em]

              transition-all
              duration-500

              hover:bg-[#B89563]
              hover:text-white
            "
            style={{
              clipPath:
                "polygon(14px 0%,100% 0%,100% calc(100% - 14px),calc(100% - 14px) 100%,0% 100%,0% 14px)",
            }}
          >
            Start Project
            <ArrowUpRight
              size={14}
              className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </button>

          {/* MOBILE BUTTON */}
          <button
            onClick={() => setOpen(!open)}
            className="
              lg:hidden
              text-white
              bg-transparent
              border-none
              cursor-pointer
            "
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </motion.nav>

        {/* MOBILE MENU */}
        <motion.div
          initial={false}
          animate={{
            opacity: open ? 1 : 0,
            y: open ? 0 : -20,
            pointerEvents: open ? "auto" : "none",
          }}
          transition={{ duration: 0.35 }}
          className="
            lg:hidden
            mt-3
            mx-auto
            max-w-7xl

            border
            border-white/10

            bg-black/95
            backdrop-blur-3xl
          "
          style={{
            clipPath:
              "polygon(18px 0%,100% 0%,100% calc(100% - 18px),calc(100% - 18px) 100%,0% 100%,0% 18px)",
          }}
        >
          <div className="flex flex-col py-6">
            {links.map((item) => (
              <button
                key={item.href}
                onClick={() => scrollToSection(item.href)}
                className="
                  py-4
                  text-center

                  uppercase
                  tracking-[0.3em]
                  text-[12px]

                  text-white/70
                  hover:text-white

                  transition-colors
                "
              >
                {item.label}
              </button>
            ))}

            <div className="px-6 pt-6">
              <button
                onClick={() => scrollToSection("#contact")}
                className="
                  w-full

                  flex items-center
                  justify-center
                  gap-3

                  py-4

                  bg-[#F6F1E9]
                  text-black

                  uppercase
                  text-[11px]
                  tracking-[0.25em]

                  transition-all
                  duration-300

                  hover:bg-[#B89563]
                  hover:text-white
                "
                style={{
                  clipPath:
                    "polygon(14px 0%,100% 0%,100% calc(100% - 14px),calc(100% - 14px) 100%,0% 100%,0% 14px)",
                }}
              >
                Start Project
                <ArrowUpRight size={14} />
              </button>
            </div>
          </div>
        </motion.div>
      </header>
    </>
  );
}
