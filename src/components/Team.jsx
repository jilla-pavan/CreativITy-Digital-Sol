import { motion } from "framer-motion";
import SectionLabel from "./SectionLabel";
import teammember3 from "../assets/team/maggie-profile-pic.jpeg";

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
    role: "Web & Mobile",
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
      teammember3,
  },
];

function TeamCard({ image, name, role, description }) {
  return (
    <div
      className="
        group
        flex
        flex-col
        h-full
      "
      style={{ background: "#141414" }}
    >
      {/* IMAGE */}
      <div className="overflow-hidden aspect-[4/5]">
        <img
          src={image}
          alt={name}
          className="
            w-full
            h-full
            object-cover

            grayscale
            transition-all
            duration-700

            group-hover:grayscale-0
            group-hover:scale-[1.03]
          "
        />
      </div>

      {/* CONTENT */}
      <div
        className="
          p-6
          sm:p-8
          lg:p-10

          flex
          flex-col
          flex-1
        "
      >
        <div
          className="
            text-[10px]
            sm:text-[11px]

            tracking-[0.14em]
            uppercase

            text-gold

            mb-3
          "
        >
          {role}
        </div>

        <h3
          className="
            font-serif
            font-light
            text-cream
            leading-tight

            text-[1.5rem]
            sm:text-[1.65rem]
            lg:text-[1.75rem]

            mb-4
            lg:mb-5
          "
        >
          {name}
        </h3>

        <p
          className="
            text-[0.85rem]
            sm:text-[0.875rem]

            leading-[1.8]
            text-muted

            flex-1
          "
        >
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
      className="
        py-20
        sm:py-24
        lg:py-28

        border-t
      "
      style={{
        background: "#141414",
        borderColor: "rgba(255,255,255,0.07)",
      }}
    >
      <div
        className="
          px-4
          sm:px-6
          md:px-8
          lg:px-12
        "
      >
        <div className="px-5 sm:px-8 md:px-12 lg:px-16">
          <SectionLabel>Meet the team</SectionLabel>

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
            The people behind every experience.
            <br className="hidden sm:block" />
            <span className="sm:hidden"> </span>
          </h2>
        </div>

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
          }}
        >
          {team.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{
                once: true,
                amount: 0.2,
              }}
              transition={{
                duration: 0.6,
                delay: index * 0.1,
              }}
              className="h-full"
            >
              <TeamCard {...member} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
