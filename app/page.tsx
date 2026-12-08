import Header from "@/components/header"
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
        <Hero projectCount={projects.length} />
        <Projects projects={projects} />
        <ContactCard />
      </main>
      <Footer />
    </>
  )
}
