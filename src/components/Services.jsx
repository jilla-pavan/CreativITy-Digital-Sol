import { useRef } from "react";
import { motion } from "framer-motion";
import { useReveal } from "../hooks/useReveal";
import SectionLabel from "./SectionLabel";

const services = [
  {
    num: "01",
    title: "Web Design",
    body: "Interfaces built around your customer's journey. Every layout decision is a business decision — from landing pages that convert to SaaS dashboards that retain.",
  },
  {
    num: "02",
    title: "Frontend Development",
    body: "Clean, performant code that loads fast and scales further. React, Next.js, and modern stacks built to production standards — not just to look good in demos.",
  },
  {
    num: "03",
    title: "Brand Identity",
    body: "A visual system that speaks authority before a word is read. Logo, typography, color — the foundation everything else is built on.",
  },
  {
    num: "04",
    title: "E-Commerce",
    body: "Stores that reduce friction and increase order value. Custom Shopify builds, headless commerce, and checkout experiences optimized for conversion.",
  },
  {
    num: "05",
    title: "CMS & Webflow",
    body: "Enterprise-grade content management your team can actually use. We build so your marketing team stays independent — no developer required.",
  },
  {
    num: "06",
    title: "Growth Strategy",
    body: "Design and development without a growth plan is decoration. We pair every build with analytics, SEO architecture, and conversion strategy.",
  },
];

function ServiceCard({ num, title, body }) {
  const cardRef = useRef(null);

  const onMouseMove = (e) => {
    const r = cardRef.current.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * 100;
    const y = ((e.clientY - r.top) / r.height) * 100;
    cardRef.current.style.setProperty("--mx", `${x}%`);
    cardRef.current.style.setProperty("--my", `${y}%`);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={onMouseMove}
      className="spotlight-card bg-graphite p-10 flex flex-col cursor-default group"
    >
      <span className="relative z-10 text-[0.6875rem] tracking-[0.14em] text-gold font-medium mb-6">
        {num}
      </span>
      <h3 className="relative z-10 font-serif text-[1.375rem] font-normal text-cream mb-4 leading-tight">
        {title}
      </h3>
      <p className="relative z-10 text-[0.875rem] text-muted leading-[1.8] font-light flex-1">
        {body}
      </p>
    </div>
  );
}

export default function Services() {
  const { ref, visible } = useReveal();

  return (
    <section id="services" className="bg-graphite py-28 px-6 md:px-12">
      <SectionLabel>Our expertise</SectionLabel>

      <div className="grid md:grid-cols-2 gap-16 mb-16 items-end">
        <motion.h2
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="font-serif text-[clamp(2.25rem,3.5vw,3.25rem)] font-light leading-[1.1]"
        >
          Every pixel earns its place.
        </motion.h2>
        <p className="text-[0.9375rem] text-muted font-light leading-[1.8] max-w-md pb-1">
          We work with founders, brands, and enterprises who understand that a
          great website is a business asset — not an expense.
        </p>
      </div>

      {/* Grid with hairline gaps */}
      <div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
        style={{
          gap: "1px",
          background: "rgba(255,255,255,0.07)",
          border: "1px solid rgba(255,255,255,0.07)",
        }}
      >
        {services.map((s) => (
          <ServiceCard key={s.num} {...s} />
        ))}
      </div>
    </section>
  );
}
