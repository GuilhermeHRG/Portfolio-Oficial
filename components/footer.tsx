import { profile } from "@/lib/data"

export default function Footer() {
  return (
    <footer className="mx-auto mt-8 max-w-5xl border-t border-border px-4 py-6 text-sm text-muted-foreground sm:px-6">
      © {new Date().getFullYear()} {profile.name}
    </footer>
  )
}
