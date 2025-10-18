import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Profile } from "@/components/profile"
import { Expertise } from "@/components/expertise"
import { Experience } from "@/components/experience"
import { Education } from "@/components/education"
import { Certifications } from "@/components/certifications"

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <Profile />
        <Expertise />
        <Certifications />
        <Experience />
        <Education />
      </main>
      <footer className="border-t border-border bg-card py-8">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Abhishek Tangudu. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
