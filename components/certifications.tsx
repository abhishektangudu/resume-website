import { Card } from "@/components/ui/card"
import { Award } from "lucide-react"
import Image from "next/image"

const certifications = [
  {
    name: "Salesforce Certified Platform Developer II",
    image: "/cert-platform-developer-ii.png",
  },
  {
    name: "Salesforce Certified Platform Developer I",
    image: "/cert-platform-developer-i.png",
  },
  {
    name: "Salesforce Certified Sales Cloud Consultant",
    image: "/cert-sales-cloud-consultant.png",
  },
  {
    name: "Salesforce Certified Service Cloud Consultant",
    image: "/cert-service-cloud-consultant.png",
  },
  {
    name: "Salesforce Certified Administrator",
    image: "/cert-platform-administrator.png",
  },
  {
    name: "Salesforce Certified Platform App Builder",
    image: "/cert-platform-app-builder.png",
  },
  {
    name: "Salesforce Certified Associate",
    image: "/cert-associate.png",
  },
]

export function Certifications() {
  return (
    <section id="certifications" className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-8">
            <Award className="h-8 w-8 text-primary" />
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">Certifications</h2>
          </div>
          <Card className="p-8">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {certifications.map((cert, index) => (
                <div
                  key={index}
                  className="flex flex-col items-center gap-3 p-4 rounded-lg hover:bg-muted/50 transition-colors"
                >
                  <div className="relative w-24 h-24">
                    <Image src={cert.image || "/placeholder.svg"} alt={cert.name} fill className="object-contain" />
                  </div>
                  <p className="text-xs text-center text-muted-foreground leading-tight">{cert.name}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </section>
  )
}
