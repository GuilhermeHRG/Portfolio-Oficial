import Image from "next/image"
import { Briefcase, GraduationCap, Mail, MapPin } from "lucide-react"
import cover from "../public/images/bg.gif"
import { profile, skills, username } from "@/lib/data"

export default function Hero({ projectCount }: { projectCount: number }) {
  return (
    <section id="inicio" className="pt-16">
      <div className="relative h-36 w-full overflow-hidden bg-secondary sm:h-52">
        <Image src={cover} alt="" fill priority unoptimized sizes="100vw" className="object-cover" />
      </div>

      <div className="mx-auto max-w-xl px-4">
        <div className="relative -mt-12 flex items-end gap-5 sm:-mt-14 sm:gap-8">
          <div className="relative shrink-0">
            <Image
              src={profile.avatar}
              alt={`Foto de ${profile.name}`}
              width={112}
              height={112}
              priority
              className="h-24 w-24 rounded-full border-4 border-background bg-background object-cover sm:h-28 sm:w-28"
            />
          </div>
          <dl className="mb-2 flex flex-1 justify-around text-center">
            <div>
              <dt className="text-xs text-muted-foreground">projetos</dt>
              <dd className="text-lg font-semibold">{projectCount}</dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">tecnologias</dt>
              <dd className="text-lg font-semibold">{skills.length}</dd>
            </div>
          </dl>
        </div>

        <div className="mt-3">
          <h1 className="font-semibold">{profile.name}</h1>
          <p className="text-sm text-muted-foreground">@{username}</p>
          <ul className="mt-2 space-y-1 text-sm">
            <li className="flex items-center gap-2">
              <Briefcase size={14} className="text-muted-foreground" /> {profile.role}
            </li>
            <li className="flex items-center gap-2">
              <GraduationCap size={14} className="text-muted-foreground" /> {profile.education}
            </li>
            <li className="flex items-center gap-2">
              <MapPin size={14} className="text-muted-foreground" /> {profile.location}
            </li>
          </ul>
          <p className="mt-2 text-sm">{profile.tagline}</p>
        </div>

        <div className="mt-4 flex gap-2">
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition hover:brightness-110"
          >
            <Mail size={15} /> Enviar e-mail
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-1 items-center justify-center rounded-lg bg-secondary px-4 py-2 text-sm font-semibold transition hover:bg-border"
          >
            GitHub
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-1 items-center justify-center rounded-lg bg-secondary px-4 py-2 text-sm font-semibold transition hover:bg-border"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  )
}
