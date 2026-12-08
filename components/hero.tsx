import Image from "next/image"
import { Briefcase, GraduationCap, Mail, MapPin } from "lucide-react"
import { profile, skills, username } from "@/lib/data"

export default function Hero({ projectCount }: { projectCount: number }) {
  const stats = [
    { label: "projetos", value: projectCount },
    { label: "tecnologias", value: skills.length },
  ]

  return (
    <section id="inicio" className="relative rounded-2xl border border-border bg-card p-5">
      <Image
        src={profile.avatar}
        alt={`Foto de ${profile.name}`}
        width={112}
        height={112}
        priority
        className="relative -mt-14 h-24 w-24 rounded-full border-4 border-card bg-card object-cover sm:-mt-16 sm:h-28 sm:w-28"
      />

      <div className="mt-3">
        <h1 className="text-lg font-semibold">{profile.name}</h1>
        <p className="text-sm text-muted-foreground">@{username}</p>
      </div>

      <ul className="mt-3 space-y-1.5 text-sm">
        <li className="flex items-center gap-2">
          <Briefcase size={14} className="shrink-0 text-muted-foreground" /> {profile.role}
        </li>
        <li className="flex items-center gap-2">
          <GraduationCap size={14} className="shrink-0 text-muted-foreground" /> {profile.education}
        </li>
        <li className="flex items-center gap-2">
          <MapPin size={14} className="shrink-0 text-muted-foreground" /> {profile.location}
        </li>
      </ul>
      <p className="mt-3 text-sm text-muted-foreground">{profile.tagline}</p>

      <dl className="mt-4 grid grid-cols-2 gap-3">
        {stats.map((s) => (
          <div key={s.label} className="rounded-xl border border-border bg-secondary/50 px-3 py-2.5 text-center">
            <dd className="text-xl font-semibold leading-none">{s.value}</dd>
            <dt className="mt-1 text-xs text-muted-foreground">{s.label}</dt>
          </div>
        ))}
      </dl>

      <div className="mt-4 grid grid-cols-2 gap-2">
        <a
          href={`mailto:${profile.email}`}
          className="col-span-2 inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition hover:brightness-110"
        >
          <Mail size={15} /> Enviar e-mail
        </a>
        <a
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center rounded-lg bg-secondary px-4 py-2 text-sm font-semibold transition hover:bg-border"
        >
          GitHub
        </a>
        <a
          href={profile.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center rounded-lg bg-secondary px-4 py-2 text-sm font-semibold transition hover:bg-border"
        >
          LinkedIn
        </a>
      </div>
    </section>
  )
}
