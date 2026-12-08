import Header from "@/components/header"
import Cover from "@/components/cover"
import Hero from "@/components/hero"
import Projects from "@/components/projects"
import ContactCard from "@/components/contactCard"
import Footer from "@/components/footer"
import { getProjects } from "@/lib/github"

export default async function Home() {
  const projects = await getProjects()

  return (
    <>
      <Header />
      <main>
        <Cover />
        <div className="mx-auto grid max-w-5xl grid-cols-[minmax(0,1fr)] gap-5 px-4 pb-6 pt-5 sm:px-6 lg:grid-cols-[320px_minmax(0,1fr)] lg:items-start">
          <div className="lg:col-start-1 lg:row-start-1">
            <Hero projectCount={projects.length} />
          </div>
          <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
            <Projects projects={projects} />
          </div>
          <div className="lg:col-start-1 lg:row-start-2">
            <ContactCard />
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
