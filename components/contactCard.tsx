import { profile } from "@/lib/data"

const links = [
  { label: "E-mail", value: profile.email, href: `mailto:${profile.email}` },
  { label: "GitHub", value: "GuilhermeHRG", href: profile.github },
  { label: "LinkedIn", value: "guilhermehrg", href: profile.linkedin },
]

export default function ContactCard() {
  return (
    <section id="contato" className="mx-auto max-w-xl px-4 py-6">
      <h2 className="mb-3 text-sm font-semibold">Contato</h2>
      <ul className="divide-y divide-border rounded-xl border border-border">
        {links.map(({ label, value, href }) => (
          <li key={label}>
            <a
              href={href}
              target={href.startsWith("mailto:") ? undefined : "_blank"}
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-4 px-4 py-3 text-sm transition hover:bg-secondary"
            >
              <span className="text-muted-foreground">{label}</span>
              <span className="truncate font-medium">{value}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
