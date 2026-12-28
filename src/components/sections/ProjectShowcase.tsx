"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { PROJECTS } from "@/lib/projects-data";
import { SKILL_CATEGORIES } from "@/lib/skills-data";
import ProjectCard from "@/components/ui/ProjectCard";

export default function ProjectShowcase() {
  const [active, setActive] = useState("All");

  const filters = useMemo(() => {
    const projectTech = new Set(PROJECTS.flatMap((p) => p.tech));
    const inSync = SKILL_CATEGORIES
      .flatMap((c) => c.skills)
      .filter((s) => projectTech.has(s));
    return ["All", ...Array.from(new Set(inSync))];
  }, []);

  const visible = useMemo(
    () =>
      active === "All" ? PROJECTS : PROJECTS.filter((p) => p.tech.includes(active)),
    [active]
  );

  return (
    <section id="projects" className="mx-auto max-w-6xl px-4 sm:px-6 py-16 sm:py-24 lg:py-28">

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5 }}
        className="mb-12"
      >
        <p className="mb-2 font-mono text-xs tracking-widest text-(--cyan) uppercase">
          {"// projects"}
        </p>
        <h2 className="text-3xl font-bold text-(--text-base) sm:text-4xl">
          Things I&apos;ve Built
        </h2>
      </motion.div>

      {/* Filter bar */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="mb-10 flex flex-wrap gap-2"
      >
        {filters.map((tag) => (
          <button
            key={tag}
            onClick={() => setActive(tag)}
            className={`rounded-lg border px-3 py-1.5 font-mono text-xs transition-all duration-200 ${
              active === tag
                ? "border-(--cyan) bg-(--cyan-dim) text-(--cyan)"
                : "border-(--border-subtle) text-(--text-muted) hover:border-(--cyan) hover:text-(--text-base)"
            }`}
          >
            {tag}
          </button>
        ))}
      </motion.div>

      {/* Card grid */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((project, i) => (
          <ProjectCard key={project.id} project={project} index={i} />
        ))}
      </div>
    </section>
  );
}
