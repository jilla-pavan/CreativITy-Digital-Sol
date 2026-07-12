import { useMemo, useState } from "react";
import SectionLabel from "./SectionLabel";
import CategoryFilter from "./CategoryFilter";
import ProjectCard from "./ProjectCard";

const categories = ["Web", "Apps", "AI"];

const projects = [
  // ==========================================
  // WEB
  // ==========================================

  {
    id: 1,
    category: "Web",
    title: "3D Websites",
    demo: "https://aether-3-d-website.vercel.app/",
  },
  {
    id: 2,
    category: "Web",
    title: "Travel Websites",
    demo: "https://zenyatra.vercel.app/",
  },
  {
    id: 3,
    category: "Web",
    title: "Photography Websites",
    demo: "https://photo-studio-demo-pi.vercel.app/",
  },
  {
    id: 4,
    category: "Web",
    title: "Fitness & Gym Websites",
    demo: "https://iron-heaven-2026.vercel.app/",
  },
  {
    id: 5,
    category: "Web",
    title: "Digital Invitation Websites",
    demo: "https://premium-digital-wedding-invitation.vercel.app/",
  },
  {
    id: 6,
    category: "Web",
    title: "Education Websites",
    demo: "https://www.careersureacademy.com/",
  },

  // ==========================================
  // APPS
  // ==========================================

  {
    id: 7,
    category: "Apps",
    title: "Zaap",
    demo: "https://play.google.com/store/apps/details?id=com.zaap&pcampaignid=web_share",
  },
  {
    id: 8,
    category: "Apps",
    title: "Atoma Pay",
    demo: "https://play.google.com/store/apps/details?id=com.mtna.momo.customer&hl=en_IN",
  },
  {
    id: 9,
    category: "Apps",
    title: "My.Win",
    demo: "https://play.google.com/store/apps/details?id=com.Maybank.Maybank&pcampaignid=web_share",
  },
  {
    id: 10,
    category: "Apps",
    title: "Touch UI",
    demo: "https://play.google.com/store/apps/details?id=com.touch_contacts.app&pcampaignid=web_share",
  },
  {
    id: 11,
    category: "Apps",
    title: "MedMate",
    demo: "https://play.google.com/store/apps/details?id=com.mednmind.medmate_mobile&pcampaignid=web_share",
  },
  {
    id: 12,
    category: "Apps",
    title: "Loqqat",
    demo: "https://play.google.com/store/apps/details?id=com.loqqat.parent&pcampaignid=web_share",
  },
  {
    id: 13,
    category: "Apps",
    title: "Teatalz",
    demo: "https://www.teatalz.com/",
  },

  // ==========================================
  // AI
  // ==========================================
  {
    id: 14,
    category: "AI",
    title: "AI Chatbots",
    status: "Currently Building",
  },

  {
    id: 15,
    category: "AI",
    title: "WhatsApp Automation",
    status: "Currently Building",
  },

  {
    id: 16,
    category: "AI",
    title: "Business Automation",
    status: "Currently Building",
  },

  {
    id: 17,
    category: "AI",
    title: "AI Voice Agents",
    status: "Currently Building",
  },

  {
    id: 18,
    category: "AI",
    title: "Custom AI Solutions",
    status: "Currently Building",
  },
];

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState(categories[0]);

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") return projects;

    return projects.filter((project) => project.category === activeCategory);
  }, [activeCategory]);

  return (
    <section
      id="portfolio"
      className="relative overflow-hidden bg-black py-24 lg:py-32"
    >
      {/* Ambient Glow */}
      <div className="absolute left-1/2 top-0 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-[#C7A15A]/5 blur-[180px]" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        {/* Header */}

        <div className="px-5 sm:px-8 md:px-12 lg:px-16">
          <SectionLabel>Selected Work</SectionLabel>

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
            Digital products that speak for themselves
            <br className="hidden sm:block" />
            <span className="sm:hidden"> </span>
          </h2>
        </div>

        {/* Category Filter */}
        <div className="mt-20">
          <CategoryFilter
            categories={categories}
            activeCategory={activeCategory}
            setActiveCategory={setActiveCategory}
          />
        </div>

        {/* Projects */}
        <div className="mt-14 grid grid-cols-1 gap-px bg-white/10 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
