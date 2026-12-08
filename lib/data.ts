import geoparque from "../public/images/geoparque.jpg"
import taskmaster from "../public/images/taskmaster.jpg"
import timework from "../public/images/timework.jpg"
import bot from "../public/images/bot.jpg"
import type { StaticImageData } from "next/image"

export const profile = {
  name: "Guilherme Guelere",
  role: "Desenvolvedor Front-end",
  tagline: "Desenvolvo interfaces com React, TypeScript e Next.js.",
  location: "Paraná, Brasil",
  education: "Bacharel em Sistemas de Informação · IFPR",
  avatar: "https://github.com/GuilhermeHRG.png",
  github: "https://github.com/GuilhermeHRG",
  linkedin: "https://linkedin.com/in/guilhermehrg",
  email: "guilhermeg.dev@gmail.com",
}

export const navItems = [
  { label: "Projetos", href: "#projetos" },
  { label: "Contato", href: "#contato" },
]

export const username = "guilhermehrg"

export const skills = [
  { name: "React", short: "Re" },
  { name: "Next.js", short: "Nx" },
  { name: "TypeScript", short: "TS" },
  { name: "JavaScript", short: "JS" },
  { name: "Tailwind", short: "Tw" },
  { name: "Node.js", short: "No" },
  { name: "Git", short: "Gi" },
]

export type Project = {
  title: string
  description: string
  /** Captura do projeto (arquivo local ou URL do README); sem imagem, o card mostra uma capa gerada */
  image: StaticImageData | string | null
  tags: string[]
  category: string
  githubUrl: string
  /** Data de criação do repositório no GitHub */
  createdAt: string
  demoUrl?: string
}

// Textos e capturas personalizados (usados quando o repositório está entre os favoritos)
// e também como lista reserva se a API do GitHub estiver indisponível.
export const curatedProjects: Project[] = [
  {
    title: "Geoparque Caiuá",
    description: "Landing page institucional para o Geoparque Caiuá, construída com Next.js.",
    image: geoparque,
    tags: ["Next.js", "TypeScript", "Landing Page"],
    category: "TypeScript",
    githubUrl: "https://github.com/GuilhermeHRG/Geoparque-Caiua",
    createdAt: "2025-04-14T13:49:42Z",
  },
  {
    title: "Task Master",
    description: "Sistema Kanban para organizar e acompanhar o andamento de projetos.",
    image: taskmaster,
    tags: ["TypeScript", "React", "Kanban"],
    category: "TypeScript",
    githubUrl: "https://github.com/GuilhermeHRG/Task-Master",
    createdAt: "2025-04-16T13:13:37Z",
  },
  {
    title: "TimeWork",
    description: "Meu TCC: extensão para VS Code que monitora atividades de desenvolvimento de forma automatizada.",
    image: timework,
    tags: ["TypeScript", "VS Code", "Extensão"],
    category: "TypeScript",
    githubUrl: "https://github.com/GuilhermeHRG/TimeWork",
    createdAt: "2025-03-06T22:40:54Z",
  },
  {
    title: "Bot Reminder",
    description: "Bot para WhatsApp que automatiza o envio de lembretes.",
    image: bot,
    tags: ["JavaScript", "WhatsApp", "Automação"],
    category: "JavaScript",
    githubUrl: "https://github.com/GuilhermeHRG/Bot--Reminder",
    createdAt: "2025-04-15T20:10:33Z",
  },
]

