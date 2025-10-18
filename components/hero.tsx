import { MapPin, Phone, Mail, Linkedin } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section className="border-b border-border bg-gradient-to-b from-background to-secondary/20 py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl">
          <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-4 text-balance">Abhishek Tangudu</h1>
          <p className="text-xl md:text-2xl text-primary font-medium mb-6">Lead Salesforce Developer</p>
          <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-8">
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              <span>San Ramon, CA</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="h-4 w-4" />
              <a href="tel:631.459.2907" className="hover:text-foreground transition-colors">
                631.459.2907
              </a>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="h-4 w-4" />
              <a href="mailto:abhishek.tangudu@outlook.com" className="hover:text-foreground transition-colors">
                abhishek.tangudu@outlook.com
              </a>
            </div>
            <div className="flex items-center gap-2">
              <Linkedin className="h-4 w-4" />
              <a
                href="https://linkedin.com/in/abhishek-tangudu"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-foreground transition-colors"
              >
                LinkedIn
              </a>
            </div>
          </div>
          <div className="flex gap-3">
            <Button asChild size="lg">
              <a href="mailto:abhishek.tangudu@outlook.com">Get in Touch</a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a href="#experience">View Experience</a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
