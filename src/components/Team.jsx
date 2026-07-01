import { motion } from "framer-motion";
import SectionLabel from "./SectionLabel";

const team = [
  {
    name: "Srinivas K",
    role: "Technology & Engineering",
    description:
      "Leading technical strategy, architecture, and scalable systems that form the foundation of every digital product we create.",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=1200&q=80",
  },
  {
    name: "Pavan J",
    role: "Founder · Web & Mobile",
    description:
      "Designing and building premium web experiences and mobile applications with a focus on performance, usability, and business impact.",
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=1200&q=80",
  },
  {
    name: "Maggie H",
    role: "Growth & Partnerships",
    description:
      "Nurturing long-term partnerships, guiding project success, and helping clients transform ideas into sustainable growth.",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=1200&q=80",
  },
];

function TeamCard({ image, name, role, description }) {
  return (
    <div className="group flex flex-col" style={{ background: "#141414" }}>
      <div className="overflow-hidden aspect-[4/5]">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-[1.03]"
        />
      </div>

      <div className="p-10 flex flex-col flex-1">
        <div className="text-[0.6875rem] tracking-[0.14em] uppercase text-gold mb-3">
          {role}
        </div>

        <h3 className="font-serif text-[1.75rem] font-light text-cream leading-tight mb-5">
          {name}
        </h3>

        <p className="text-[0.875rem] leading-[1.8] text-muted">
          {description}
        </p>
      </div>
    </div>
  );
}

export default function Team() {
  return (
    <section
      id="team"
      className="py-28 border-t"
      style={{
        background: "#141414",
        borderColor: "rgba(255,255,255,0.07)",
      }}
    >
      <div className="px-6 md:px-12">
        <SectionLabel>Meet the team</SectionLabel>

        <h2 className="font-serif text-[clamp(2rem,3vw,2.75rem)] font-light leading-[1.1] max-w-md mb-16">
          The people behind
          <br />
          every experience.
        </h2>

        <div
          className="grid grid-cols-1 md:grid-cols-3"
          style={{
            gap: "1px",
            background: "rgba(255,255,255,0.07)",
          }}
        >
          {team.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * 0.1,
              }}
            >
              <TeamCard {...member} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
