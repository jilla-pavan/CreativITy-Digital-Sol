import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaArrowUp, FaWhatsapp } from "react-icons/fa";

export default function FloatingActions() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 400);
    };

    window.addEventListener("scroll", onScroll);

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <>
      {/* WhatsApp */}
      <motion.a
        href="https://wa.me/919923214340"
        target="_blank"
        rel="noopener noreferrer"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.4 }}
        aria-label="Chat on WhatsApp"
        className="
    fixed bottom-20 left-6 md:left-12 z-50
    w-12 h-12 rounded-full
    border border-white/10
    bg-[#141414]/90 backdrop-blur-xl
    flex items-center justify-center
    text-white/60
    hover:text-[#25D366]
    hover:border-[#25D366]/30
    transition-all duration-300
  "
      >
        <FaWhatsapp size={18} />
      </motion.a>

      {/* Scroll To Top */}
      <AnimatePresence>
        {visible && (
          <motion.button
            onClick={scrollToTop}
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ duration: 0.25 }}
            aria-label="Scroll to top"
            className="
              fixed bottom-20 right-6 md:right-12 z-50
              w-12 h-12 rounded-full
              border border-white/10
              bg-[#141414]/90 backdrop-blur-xl
              flex items-center justify-center
              text-white/60
              hover:text-white
              hover:border-white/20
              transition-all duration-300
            "
          >
            <FaArrowUp size={14} />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
