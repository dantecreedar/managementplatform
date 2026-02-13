"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ProjectCard } from "@/components/ProjectCard";
import { projectCategories, projects } from "@/data/projects";

export function ProjectFilters() {
  const [activeCategory, setActiveCategory] = useState<(typeof projectCategories)[number]>("Todos");

  const filteredProjects = useMemo(() => {
    if (activeCategory === "Todos") {
      return projects;
    }
    return projects.filter((project) => project.category === activeCategory);
  }, [activeCategory]);

  return (
    <div>
      <div className="mb-8 flex flex-wrap gap-2">
        {projectCategories.map((category) => {
          const active = activeCategory === category;
          return (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                active
                  ? "bg-brand-600 text-white"
                  : "border border-black/[0.11] bg-white/86 text-graphite-700 hover:border-brand-500/55 hover:text-brand-700 dark:border-white/[0.16] dark:bg-[#0f1822]/92 dark:text-zinc-100 dark:hover:text-brand-200"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      <motion.div
        key={activeCategory}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
      >
        {filteredProjects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </motion.div>
    </div>
  );
}
