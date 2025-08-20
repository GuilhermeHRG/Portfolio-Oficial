"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Code2, ExternalLink, Github, Linkedin, Mail, Globe } from "lucide-react"
import ProfileHeader from "@/components/profile-header"
import ProjectCard from "@/components/project-card"
import SkillBadge from "@/components/skill-badge"
import { useMobile } from "@/hooks/use-mobile"
import geoparque from '../public/images/geoparque.jpg'
import taskmaster from '../public/images/taskmaster.jpg'
import timework from '../public/images/timework.jpg'
import bot from '../public/images/bot.jpg'
import Footer from "@/components/footer"

export default function Home() {
  const isMobile = useMobile()

  return (
    <div className="min-h-screen  text-gray-50">
      <ProfileHeader onMenuClick={() => { }} />

      {/* Main Content */}
      <div className="container mx-auto px-4 py-4">
        <div className="flex  gap-6">
          {!isMobile && (
            <div className="w-80 space-y-4 ">
              
              <Card className="bg-white p-4 rounded-lg shadow-sm">
                <h2 className="text-lg font-bold mb-3 text-gray-900">Habilidades</h2>
                <div className="flex flex-wrap gap-2">
                  <SkillBadge name="React" //@ts-ignore 
                    variant="facebook" />
                  <SkillBadge name="TypeScript" //@ts-ignore
                    variant="facebook" />
                  <SkillBadge name="Next.js" //@ts-ignore
                    variant="facebook" />
                  <SkillBadge name="Tailwind CSS" //@ts-ignore 
                    variant="facebook" />
                  <SkillBadge name="Node.js" //@ts-ignore
                    variant="facebook" />
                  <SkillBadge name="Git" //@ts-ignore
                    variant="facebook" />
                </div>
              </Card>

              {/* Social Links */}
              <Card className="bg-white p-4 rounded-lg shadow-sm">
                <h2 className="text-lg font-bold mb-3 text-gray-900">Redes Sociais</h2>
                <div className="space-y-2">
                  <Link href="https://github.com/GuilhermeHRG" target="_blank">
                    <Button variant="ghost" className="w-full justify-start gap-2 text-gray-700 hover:bg-gray-100">
                      <Github className="h-5 w-5" />
                      GitHub
                    </Button>
                  </Link>
                  <Link href="https://linkedin.com/in/seu-linkedin" target="_blank">
                    <Button variant="ghost" className="w-full justify-start gap-2 text-gray-700 hover:bg-gray-100">
                      <Linkedin className="h-5 w-5" />
                      LinkedIn
                    </Button>
                  </Link>
                  <Link href="mailto:seu@email.com">
                    <Button variant="ghost" className="w-full justify-start gap-2 text-gray-700 hover:bg-gray-100">
                      <Mail className="h-5 w-5" />
                      Email
                    </Button>
                  </Link>
                </div>
              </Card>
            </div>
          )}
          {/* Main Content */}
          <div className="flex-1">
            {/* Projects Tabs */}
            <Card id="projetos" className="bg-white rounded-lg shadow-sm">
              <div className="p-4">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-lg font-bold flex items-center gap-2 text-gray-900">
                    <Code2 size={20} />
                    Principais Projetos no GitHub
                  </h2>
                  <Link href="https://github.com/GuilhermeHRG?tab=repositories" target="_blank">
                    <Button variant="ghost" className="text-blue-600 p-0 h-auto hover:bg-blue-50">
                      Ver todos <ExternalLink size={14} className="ml-1" />
                    </Button>
                  </Link>
                </div>
                <Tabs defaultValue="all" className="w-full">
                  <TabsList className="bg-blue-100 mb-4 text-black">
                    <TabsTrigger value="all" className="data-[state=active]:bg-blue-500 data-[state=active]:shadow-sm text-black">
                      Todos
                    </TabsTrigger>
                    <TabsTrigger value="typescript" className="data-[state=active]:bg-blue-500 data-[state=active]:shadow-sm text-black">
                      TypeScript
                    </TabsTrigger>
                    <TabsTrigger value="javascript" className="data-[state=active]:bg-blue-500 data-[state=active]:shadow-sm text-black">
                      JavaScript
                    </TabsTrigger>
                  </TabsList>
                  <TabsContent value="all" className="mt-0">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <ProjectCard
                        title="Geoparque-Caiua"
                        description="Landing page para o Geoparque Caiuá usando NextJs"
                        //@ts-ignore
                        image={geoparque}
                        tags={["NextJs", "TypeScript", "Landing Page"]}
                        githubUrl="https://github.com/GuilhermeHRG/Geoparque-Caiua"
                        variant="facebook"
                      />
                      <ProjectCard
                        title="Task-Master"
                        description="Sistema Kanban para gerenciar projetos"
                        //@ts-ignore
                        image={taskmaster}
                        tags={["TypeScript", "React", "Kanban"]}
                        githubUrl="https://github.com/GuilhermeHRG/Task-Master"
                        variant="facebook"
                      />
                      <ProjectCard
                        title="TimeWork"
                        description="Meu TCC (Extensão para VS Code para monitoramento de Atividades automatizado)"
                        //@ts-ignore
                        image={timework}
                        tags={["TypeScript", "VS Code", "Extensão"]}
                        githubUrl="https://github.com/GuilhermeHRG/TimeWork"
                        variant="facebook"
                      />
                      <ProjectCard
                        title="Bot-Reminder"
                        description="Bot para WhatsApp, automatização de lembretes"
                        //@ts-ignore
                        image={bot}
                        tags={["JavaScript", "WhatsApp", "Automação"]}
                        githubUrl="https://github.com/GuilhermeHRG/Bot--Reminder"
                        variant="facebook"
                      />
                    </div>
                  </TabsContent>
                  <TabsContent value="typescript" className="mt-0">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <ProjectCard
                        title="Geoparque-Caiua"
                        description="Landing page para o Geoparque Caiuá usando NextJs"
                        //@ts-ignore
                        image={geoparque}
                        tags={["NextJs", "TypeScript", "Landing Page"]}
                        githubUrl="https://github.com/GuilhermeHRG/Geoparque-Caiua"
                        variant="facebook"
                      />
                      <ProjectCard
                        title="Task-Master"
                        description="Sistema Kanban para gerenciar projetos"
                        //@ts-ignore
                        image={taskmaster}
                        tags={["TypeScript", "React", "Kanban"]}
                        githubUrl="https://github.com/GuilhermeHRG/Task-Master"
                        variant="facebook"
                      />
                      <ProjectCard
                        title="TimeWork"
                        description="Meu TCC (Extensão para VS Code para monitoramento de Atividades automatizado)"
                        //@ts-ignore
                        image={timework}
                        tags={["TypeScript", "VS Code", "Extensão"]}
                        githubUrl="https://github.com/GuilhermeHRG/TimeWork"
                        variant="facebook"
                      />
                    </div>
                  </TabsContent>
                  <TabsContent value="javascript" className="mt-0">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <ProjectCard
                        title="Bot-Reminder"
                        description="Bot para WhatsApp, automatização de lembretes"
                        //@ts-ignore
                        image={bot}
                        tags={["JavaScript", "WhatsApp", "Automação"]}
                        githubUrl="https://github.com/GuilhermeHRG/Bot--Reminder"
                        variant="facebook"
                      />
                    </div>
                  </TabsContent>
                </Tabs>
              </div>
            </Card>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}