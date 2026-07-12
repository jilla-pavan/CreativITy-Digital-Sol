import { useRef } from "react";
import { motion } from "framer-motion";
import { useReveal } from "../hooks/useReveal";
import SectionLabel from "./SectionLabel";

const services = [
  {
    num: "01",
    title: "Web Development",
    body: "Custom business websites, web applications, and enterprise solutions built for speed, scalability, and long-term growth using modern technologies.",
  },
  {
    num: "02",
    title: "UI/UX Design",
    body: "Modern user interface and user experience design focused on usability, accessibility, and conversion—crafting digital experiences that are elegant, intuitive, and built to perform.",
  },
  {
    num: "03",
    title: "Mobile App Development",
    body: "Custom Android and iOS applications built with native and cross-platform technologies, delivering seamless performance, intuitive experiences, and scalable business solutions.",
  },
  {
    num: "04",
    title: "AI Automation",
    body: "Intelligent AI-powered workflows, chatbots, WhatsApp automation, and business process automation that reduce manual work, improve efficiency, and accelerate growth.",
  },
  {
    num: "05",
    title: "Digital Marketing",
    body: "Data-driven marketing strategies that increase brand visibility, generate qualified leads, and maximize return on your marketing investment.",
  },
  {
    num: "06",
    title: "SEO & Maintenance",
    body: "Improve your search visibility with strategic SEO while ensuring your website remains secure, optimized, updated, and performing at its best through continuous maintenance and support.",
  },
];

function ServiceCard({ num, title, body }) {
  const cardRef = useRef(null);

  const onMouseMove = (e) => {
    if (!cardRef.current || window.innerWidth < 1024) return;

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
      className="
        spotlight-card
        bg-graphite

        p-6
        sm:p-8
        lg:p-10

        flex
        flex-col

        min-h-[280px]
        sm:min-h-[320px]

        cursor-default
        group
      "
    >
      <span
        className="
          relative z-10

          text-[10px]
          sm:text-[11px]

          tracking-[0.14em]
          text-gold
          font-medium

          mb-5
          sm:mb-6
        "
      >
        {num}
      </span>

      <h3
        className="
          relative z-10

          font-serif
          font-normal
          text-cream

          text-[1.2rem]
          sm:text-[1.3rem]
          lg:text-[1.375rem]

          mb-4
          leading-tight
        "
      >
        {title}
      </h3>

      <p
        className="
          relative z-10

          flex-1

          text-[0.85rem]
          sm:text-[0.875rem]

          text-muted
          font-light

          leading-[1.8]
        "
      >
        {body}
      </p>
    </div>
  );
}

export default function Services() {
  const { ref, visible } = useReveal();

  return (
    <section
      id="services"
      className="
        bg-graphite

        py-20
        sm:py-24
        lg:py-28

        px-4
        sm:px-6
        md:px-8
        lg:px-12
      "
    >
      <div className="px-5 sm:px-8 md:px-12 lg:px-16">
        <SectionLabel>Our expertise</SectionLabel>

        <h2
          className="
                font-serif
                font-light
                leading-[1.1]
    
                text-[2rem]
                sm:text-[2.4rem]
                lg:text-[2.75rem]
    
                max-w-full
                sm:max-w-lg
                md:max-w-xl
    
                mb-12
                lg:mb-16
              "
        >
          Every pixel earns its place.
          <br className="hidden sm:block" />
          <span className="sm:hidden"> </span>
        </h2>
      </div>

      {/* SERVICES GRID */}
      <div
        className="
          grid
          grid-cols-1
          md:grid-cols-2
          xl:grid-cols-3
        "
        style={{
          gap: "1px",
          background: "rgba(255,255,255,0.07)",
          border: "1px solid rgba(255,255,255,0.07)",
        }}
      >
        {services.map((service) => (
          <ServiceCard key={service.num} {...service} />
        ))}
      </div>
    </section>
  );
}
