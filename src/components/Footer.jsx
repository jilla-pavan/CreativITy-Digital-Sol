import { FaInstagram, FaLinkedinIn } from "react-icons/fa";

export default function Footer() {
  return (
    <footer
      className="bg-black border-t px-6 md:px-12 py-8 flex flex-col md:flex-row items-center justify-between gap-6"
      style={{ borderColor: "rgba(255,255,255,0.07)" }}
    >
      {/* Logo */}
      <div className="font-serif text-[1.0625rem] text-muted">
        CDS<span className="text-gold">.</span>
      </div>

      {/* Copyright */}
      <div className="text-[0.75rem] text-white/30 tracking-[0.04em] text-center">
        © {new Date().getFullYear()} Creativity Digital Solutions. All rights
        reserved.
      </div>

      {/* Socials */}
      <div className="flex items-center gap-3">
        <a
          href="https://www.instagram.com/creativity_digital_sol/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram"
          className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:border-white/20 transition-all duration-300"
        >
          <FaInstagram size={15} />
        </a>

        <a
          href="https://www.linkedin.com/in/creativity-digital-solutions"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:border-white/20 transition-all duration-300"
        >
          <FaLinkedinIn size={14} />
        </a>
      </div>
    </footer>
  );
}
