import { curatedProjects, type Project } from "@/lib/data"

const OWNER = "GuilhermeHRG"

type Repo = {
  name: string
  description: string | null
  language: string | null
  topics?: string[]
  html_url: string
  homepage: string | null
  created_at: string
  fork: boolean
  default_branch: string
  owner: { login: string }
}

const byNewest = (a: Project, b: Project) => b.createdAt.localeCompare(a.createdAt)

// Primeira imagem do README que não seja selo/badge
async function readmeImage(repo: Repo): Promise<string | null> {
  try {
    const base = `https://raw.githubusercontent.com/${repo.owner.login}/${repo.name}/${repo.default_branch}`
    const res = await fetch(`${base}/README.md`, { next: { revalidate: 3600 } })
    if (!res.ok) return null
    const text = await res.text()
    const urls = [...text.matchAll(/!\[[^\]]*\]\(\s*<?([^)\s>]+)|<img[^>]+src=["']([^"']+)["']/gi)].map((m) => m[1] ?? m[2])
    const url = urls.find((u) => !/shields\.io|badge|img\.shields|\.svg(\?|$)/i.test(u))
    if (!url) return null
    if (/^https?:\/\//i.test(url)) return url
    return `${base}/${url.replace(/^\.?\//, "")}`
  } catch {
    return null
  }
}

const prettify = (name: string) => name.replace(/[-_]+/g, " ").trim()

export async function getProjects(): Promise<Project[]> {
  const fallback = [...curatedProjects].sort(byNewest)

  try {
    const headers: Record<string, string> = { Accept: "application/vnd.github+json" }
    if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`

    const res = await fetch(`https://api.github.com/users/${OWNER}/starred?per_page=100`, {
      headers,
      next: { revalidate: 3600 },
    })
    if (!res.ok) return fallback

    const repos = (await res.json()) as Repo[]
    const curated = new Map(curatedProjects.map((p) => [p.githubUrl.split("/").pop()!.toLowerCase(), p]))

    const own = repos.filter((r) => r.owner.login.toLowerCase() === OWNER.toLowerCase())

    const projects = (
      await Promise.all(
        own.map<Promise<Project>>(async (r) => {
        const custom = curated.get(r.name.toLowerCase())
        if (custom) return { ...custom, createdAt: r.created_at }
        return {
          title: prettify(r.name),
          description: r.description ?? "",
          image: await readmeImage(r),
          tags: [...(r.language ? [r.language] : []), ...(r.topics ?? []).slice(0, 3)],
          category: r.language ?? "Outros",
          githubUrl: r.html_url,
          demoUrl: r.homepage || undefined,
          createdAt: r.created_at,
        }
        }),
      )
    ).sort(byNewest)

    return projects.length ? projects : fallback
  } catch {
    return fallback
  }
}
