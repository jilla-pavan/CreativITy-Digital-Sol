import { FaInstagram, FaLinkedinIn } from "react-icons/fa";

export default function Footer() {
  return (
    <footer
      className="
        bg-black
        border-t

        px-4
        sm:px-6
        md:px-8
        lg:px-12

        py-8
        sm:py-10
      "
      style={{
        borderColor: "rgba(255,255,255,0.07)",
      }}
    >
      <div
        className="
          max-w-7xl
          mx-auto

          flex
          flex-col
          md:flex-row

          items-center
          justify-between

          gap-6
          md:gap-8
        "
      >
        {/* LOGO */}
        <div
          className="
            font-serif
            text-[1rem]
            sm:text-[1.0625rem]

            text-muted
          "
        >
          CDS<span className="text-gold">.</span>
        </div>

        {/* COPYRIGHT */}
        <div
          className="
            text-center

            text-[11px]
            sm:text-[12px]

            leading-6

            text-white/30
            tracking-[0.04em]

            px-4
          "
        >
          © {new Date().getFullYear()} Creativity Digital Solutions. All rights
          reserved.
        </div>

        {/* SOCIALS */}
        <div className="flex items-center gap-3">
          <a
            href="https://www.instagram.com/creativity_digital_sol/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="
              w-9 h-9
              sm:w-10 sm:h-10

              rounded-full

              border
              border-white/10

              flex
              items-center
              justify-center

              text-white/40

              transition-all
              duration-300

              hover:text-white
              hover:border-white/20
              hover:-translate-y-[2px]
            "
          >
            <FaInstagram className="text-[14px] sm:text-[15px]" />
          </a>

          <a
            href="https://www.linkedin.com/in/creativity-digital-solutions"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="
              w-9 h-9
              sm:w-10 sm:h-10

              rounded-full

              border
              border-white/10

              flex
              items-center
              justify-center

              text-white/40

              transition-all
              duration-300

              hover:text-white
              hover:border-white/20
              hover:-translate-y-[2px]
            "
          >
            <FaLinkedinIn className="text-[13px] sm:text-[14px]" />
          </a>
        </div>
      </div>
    </footer>
  );
}
