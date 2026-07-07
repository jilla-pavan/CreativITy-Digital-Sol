import { ArrowUpRight, Hammer } from "lucide-react";

export default function ProjectCard({ project }) {
  const isLive = Boolean(project.demo);

  const CardContent = () => (
    <>
      {/* Background Number */}
      <span
        className="
          absolute
          -top-6
          -right-3

          font-serif
          font-light

          text-[7rem]
          lg:text-[8rem]

          leading-none

          text-white/[0.03]

          select-none
          pointer-events-none

          transition-all
          duration-500

          group-hover:text-[#C7A15A]/10
        "
      >
        {String(project.id).padStart(2, "0")}
      </span>

      {/* Project Name */}
      <div className="relative z-10">
        <h3
          className="
            font-serif
            font-light

            uppercase

            text-[2rem]
            md:text-[2.5rem]
            lg:text-[3rem]

            leading-[0.9]
            tracking-[-0.04em]
          "
        >
          {project.title.split(" ").map((word, index) => (
            <span key={index} className="block">
              {word}
            </span>
          ))}
        </h3>
      </div>

      {/* Footer */}
      <div className="relative z-10 flex items-center justify-between">
        {isLive ? (
          <>
            <span
              className="
                text-[11px]
                uppercase
                tracking-[0.2em]
                text-white/45
                transition-colors
                duration-300

                group-hover:text-[#C7A15A]
              "
            >
              Visit Project
            </span>

            <ArrowUpRight
              size={28}
              strokeWidth={1.5}
              className="
                transition-transform
                duration-300

                group-hover:translate-x-1
                group-hover:-translate-y-1
              "
            />
          </>
        ) : (
          <>
            <div className="flex items-center gap-2">
              <Hammer size={16} className="text-[#C7A15A]" strokeWidth={1.8} />

              <span
                className="
                  text-[11px]
                  uppercase
                  tracking-[0.2em]
                  text-[#C7A15A]
                "
              >
                {project.status || "Currently Building"}
              </span>
            </div>
          </>
        )}
      </div>
    </>
  );

  const commonClasses = `
    group
    relative
    aspect-[4/3]

    overflow-hidden

    bg-black

    p-8
    lg:p-10

    flex
    flex-col
    justify-between

    transition-all
    duration-500
  `;

  if (isLive) {
    return (
      <a
        href={project.demo}
        target="_blank"
        rel="noopener noreferrer"
        className={`${commonClasses}
          border-r
          border-b
          border-white/10

          hover:bg-[#0d0d0d]
          hover:-translate-y-1
        `}
      >
        <CardContent />
      </a>
    );
  }

  return (
    <div
      className={`${commonClasses}
        border-r
        border-b
        border-white/10

        cursor-default

        opacity-80
      `}
    >
      <CardContent />
    </div>
  );
}
