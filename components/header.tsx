import Link from "next/link"
import { Mail, Linkedin } from "lucide-react"
import Image from "next/image"

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 py-4">
        <nav className="flex items-center justify-between">
          <div className="flex items-center gap-6">
            <Link href="/" className="text-lg font-semibold text-foreground hover:text-primary transition-colors">
              Abhishek Tangudu
            </Link>
            <a
              href="https://www.salesforce.com/trailblazer/abhishektangudu"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:block transition-transform hover:scale-105"
              aria-label="View Trailblazer Profile - Double Star Ranger"
            >
              <Image
                src="/double-star-ranger.png"
                alt="Salesforce Double Star Ranger Badge"
                width={48}
                height={48}
                className="w-10 h-10 md:w-12 md:h-12"
              />
            </a>
            <div className="hidden md:flex items-center gap-4 text-sm text-muted-foreground">
              <a href="#profile" className="hover:text-foreground transition-colors">
                Profile
              </a>
              <a href="#expertise" className="hover:text-foreground transition-colors">
                Expertise
              </a>
              <a href="#certifications" className="hover:text-foreground transition-colors">
                Certifications
              </a>
              <a href="#experience" className="hover:text-foreground transition-colors">
                Experience
              </a>
              <a href="#education" className="hover:text-foreground transition-colors">
                Education
              </a>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <a
              href="mailto:abhishek.tangudu@outlook.com"
              className="text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Email"
            >
              <Mail className="h-5 w-5" />
            </a>
            <a
              href="https://linkedin.com/in/abhishek-tangudu"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-5 w-5" />
            </a>
          </div>
        </nav>
      </div>
    </header>
  )
}
