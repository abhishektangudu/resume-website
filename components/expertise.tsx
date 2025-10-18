import { Card } from "@/components/ui/card"
import { Code2, Users, Database, Shield, Workflow, TrendingUp } from "lucide-react"

const expertiseAreas = [
  {
    icon: Code2,
    title: "Enterprise Development",
    description:
      "Over 10 years of Salesforce development in enterprise environments, specializing in architecting and delivering scalable solutions using Apex, Lightning Web Components, and advanced integrations across Sales, Service, Health, and Commerce Clouds.",
  },
  {
    icon: Users,
    title: "Project Leadership",
    description:
      "Led multiple Salesforce projects from design to deployment, collaborating with cross-functional teams and mentoring junior developers to drive best practices in code quality, security, and agile delivery.",
  },
  {
    icon: Database,
    title: "Data & CI/CD",
    description:
      "Expert in data migration, code deployment, and CI/CD, utilizing tools like SFDX, Jenkins, Copado, and Jitterbit, with a strong focus on security, scalability, and development team productivity.",
  },
  {
    icon: Shield,
    title: "Security & Data Modeling",
    description:
      "Advanced skills in Salesforce security, data modeling, and governor limits, managing complex security models and overseeing data migrations and ETL processes to support business growth and compliance.",
  },
  {
    icon: Workflow,
    title: "Automation",
    description:
      "Proven ability to enhance productivity and business outcomes through declarative automation (Flows, Process Builder), and recognized for successful implementations at scale, including first-pass security reviews.",
  },
  {
    icon: TrendingUp,
    title: "Mentorship",
    description:
      "Mentor junior engineers in coding standards, code reviews, and Agile best practices, fostering a culture of continuous improvement and technical excellence.",
  },
]

export function Expertise() {
  return (
    <section id="expertise" className="py-16 md:py-24 bg-secondary/20">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12">Expertise</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {expertiseAreas.map((area, index) => (
              <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
                <area.icon className="h-8 w-8 text-primary mb-4" />
                <h3 className="text-lg font-semibold text-foreground mb-3">{area.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{area.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
