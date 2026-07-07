export default function CategoryFilter({
  categories,
  activeCategory,
  setActiveCategory,
}) {
  return (
    <div className="flex justify-center">
      <div
        className="
          inline-flex
          flex-wrap
          items-center
          justify-center
          gap-2

          rounded-full

          border
          border-white/10

          bg-white/[0.03]

          p-2

          backdrop-blur-xl
        "
      >
        {categories.map((category) => {
          const active = category === activeCategory;

          return (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`
                relative

                rounded-full

                px-6
                py-3

                text-sm
                uppercase
                tracking-[0.18em]

                transition-all
                duration-300

                ${
                  active
                    ? "bg-[#D4AF37] text-black shadow-[0_0_40px_rgba(212,175,55,.35)]"
                    : "text-white/60 hover:text-white hover:bg-white/5"
                }
              `}
            >
              {category}
            </button>
          );
        })}
      </div>
    </div>
  );
}
