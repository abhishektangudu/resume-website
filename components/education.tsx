import { Card } from "@/components/ui/card"
import { GraduationCap } from "lucide-react"

const education = [
  {
    degree: "Masters in Management Information Systems",
    institution: "Campbellsville University",
  },
  {
    degree: "Masters in Computer Engineering",
    institution: "University of New Haven",
  },
  {
    degree: "Bachelors in Electronics and Communication Engineering",
    institution: "Amrita School of Engineering",
  },
]

export function Education() {
  return (
    <section id="education" className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-3 mb-8">
            <GraduationCap className="h-8 w-8 text-primary" />
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">Education</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {education.map((edu, index) => (
              <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
                <h3 className="font-semibold text-foreground mb-2 text-balance">{edu.degree}</h3>
                <p className="text-sm text-muted-foreground">{edu.institution}</p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
