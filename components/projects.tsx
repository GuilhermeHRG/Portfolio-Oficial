"use client"

import { useState } from "react"
import { Grid3x3 } from "lucide-react"
import ProjectCard from "@/components/project-card"
import type { Project } from "@/lib/data"
import { cn } from "@/lib/utils"

export default function Projects({ projects }: { projects: Project[] }) {
  const counts = new Map<string, number>()
  projects.forEach((p) => counts.set(p.category, (counts.get(p.category) ?? 0) + 1))
  // Abas: Todos + as linguagens mais frequentes (máx. 3)
  const filters = ["Todos", ...[...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 3).map(([c]) => c)]
  const [filter, setFilter] = useState("Todos")
  const visible = filter === "Todos" ? projects : projects.filter((p) => p.category === filter)

  return (
    <section id="projetos" className="min-w-0">
      <div role="tablist" aria-label="Filtrar projetos" className="flex overflow-x-auto rounded-2xl border border-border bg-card px-2">
        {filters.map((f) => (
          <button
            key={f}
            role="tab"
            aria-selected={filter === f}
            onClick={() => setFilter(f)}
            className={cn(
              "flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap border-b-2 px-3 py-3 text-xs font-semibold uppercase tracking-wider transition",
              filter === f ? "border-foreground text-foreground" : "border-transparent text-muted-foreground hover:text-foreground",
            )}
          >
            {f === "Todos" && <Grid3x3 size={14} />} {f}
          </button>
        ))}
      </div>

      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        {visible.map((project) => (
          <ProjectCard key={project.title} {...project} />
        ))}
      </div>
    </section>
  )
}
