"use client"

import { useState } from "react"
import Image from "next/image"
import { ExternalLink, Github, Heart } from "lucide-react"
import { profile, username, type Project } from "@/lib/data"
import { cn } from "@/lib/utils"

export default function ProjectCard({ title, description, image, tags, category, githubUrl, demoUrl, createdAt }: Project) {
  const [liked, setLiked] = useState(false)
  const hue = [...title].reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 360, 7)

  return (
    <article className="overflow-hidden rounded-xl border border-border bg-card">
      <header className="flex items-center gap-3 px-3 py-2.5">
        <Image src={profile.avatar} alt="" width={32} height={32} className="h-8 w-8 rounded-full object-cover" />
        <div className="leading-tight">
          <p className="text-sm font-semibold">{username}</p>
          <p className="text-xs text-muted-foreground">{category}</p>
        </div>
      </header>

      <div className="relative aspect-square w-full bg-secondary" onDoubleClick={() => setLiked(true)}>
        {image ? (
          <Image
            src={image}
            alt={`Captura do projeto ${title}`}
            fill
            sizes="(min-width: 640px) 576px, 100vw"
            className="object-cover object-top"
          />
        ) : (
          <div
            role="img"
            aria-label={`Capa do projeto ${title}`}
            className="flex h-full w-full flex-col items-center justify-center gap-2 p-6 text-center text-white"
            style={{ background: `linear-gradient(135deg, hsl(${hue} 70% 45%), hsl(${(hue + 50) % 360} 70% 30%))` }}
          >
            <span className="text-3xl font-bold tracking-tight sm:text-4xl">{title}</span>
            <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-medium">{category}</span>
          </div>
        )}
      </div>

      <div className="px-3 pt-2.5">
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setLiked((v) => !v)}
            aria-pressed={liked}
            aria-label={liked ? "Descurtir" : "Curtir"}
            className="rounded-full p-1.5 transition hover:bg-secondary"
          >
            <Heart size={24} className={cn("transition", liked ? "fill-rose-500 text-rose-500" : "text-foreground")} />
          </button>
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Código de ${title} no GitHub`}
            className="rounded-full p-1.5 transition hover:bg-secondary"
          >
            <Github size={24} />
          </a>
          {demoUrl && (
            <a
              href={demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Abrir ${title}`}
              className="rounded-full p-1.5 transition hover:bg-secondary"
            >
              <ExternalLink size={24} />
            </a>
          )}
        </div>

        <p className="mt-1 text-sm leading-relaxed">
          <span className="font-semibold">{username}</span> <span className="font-semibold">{title}</span>
          {description && ` · ${description}`}
        </p>
        <p className="mt-1 text-sm text-primary">{tags.map((t) => `#${t.replace(/[\s.]/g, "")}`).join(" ")}</p>
        <a
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-1 block pb-1 text-xs text-muted-foreground hover:underline"
        >
          Ver código no GitHub
        </a>
        <time dateTime={createdAt} className="block pb-3 text-[10px] uppercase tracking-wide text-muted-foreground">
          {new Date(createdAt).toLocaleDateString("pt-BR", { day: "numeric", month: "long", year: "numeric", timeZone: "America/Sao_Paulo" })}
        </time>
      </div>
    </article>
  )
}
