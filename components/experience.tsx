import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Building2, Calendar } from "lucide-react"

const experiences = [
  {
    company: "Ampion",
    location: "San Ramon, CA",
    period: "November 2024 – Current",
    title: "Lead Salesforce Developer",
    description:
      "A Cleantech company providing a market-leading SaaS platform for the community solar industry. The enterprise software automates subscriber acquisition, utility data integration, consolidated billing, and revenue management for renewable energy developers.",
    achievements: [
      "Engineered scalable Salesforce solutions using Apex, LWC, and Visualforce, automating critical business processes for community solar subscriber acquisition and management.",
      "Architected Queuing mechanism for integrations between Salesforce and third-party systems via REST APIs, creating a unified platform for customer data, billing, and revenue operations.",
      "Evaluated advanced data deduplication and merging tools, safeguarding the integrity and reliability of organizational data to support informed decision-making at scale.",
      "Mentored a Salesforce engineering team, establishing coding standards and best practices that improved code quality, platform scalability, and team productivity.",
      "Developed the Commissions engine end-to-end, resolving complex pricing calculations to streamline channel sales commission payouts.",
      "Drove operational efficiency and revenue growth by translating business requirements into secure, scalable technical solutions aligned with company OKRs and security policies.",
    ],
  },
  {
    company: "Codescience",
    location: "San Ramon, CA",
    period: "August 2018 – November 2024",
    title: "Lead Salesforce Developer",
    description:
      "CodeScience, Inc. is a product development organization that enables organizations to deploy enterprise business processes in the cloud. The firm's core offering is designing and building products for Salesforce ISV partners.",
    achievements: [
      "Developed and maintained Salesforce applications for leading ISV clients—including FedEx, Walmart, Optimizely, and UiPath—across Sales, Service, Commerce, Healthcare, and Financial Services Clouds.",
      "Transformed complex client requirements into actionable user stories, playing a key role in client engagement and ensuring efficient, high-quality project delivery.",
      "Designed and implemented scalable APIs and multi-cloud solutions, including managed packages and SFCC cartridges, to enable seamless integration and data synchronization.",
      "Built advanced user interfaces using Lightning Web Components (LWC) and Aura, enhancing usability and performance across enterprise applications.",
      "Developed the Salesforce CPQ Subscription Management Connector, automating subscription asset creation, integrating with Salesforce Billing, and enabling customer self-service.",
      "Championed code quality and best practices by leading PR reviews, establishing coding standards, and mentoring team members for consistent, reliable development.",
      "Ensured security and compliance by rigorously reviewing applications for Force.com security and licensing requirements and supporting QA to minimize post-release defects.",
    ],
  },
  {
    company: "Salesforce (via P2PSofftek LLC)",
    location: "San Francisco, CA",
    period: "July 2016 – August 2018",
    title: "Sr. Salesforce Developer",
    description:
      "Salesforce is cloud-based customer relationship management (CRM) software company. It offers a wide range of cloud-based software solutions and services primarily designed to help businesses manage and analyze their customer relationships, sales, marketing, and service-related activities.",
    achievements: [
      "Served as a key member of the Salesforce Business Technology Opportunities team, focused on optimizing and streamlining sales processes.",
      "Designed and developed custom APIs to deliver real-time Opportunity data to downstream teams including Quotes to Cash and Commissions resulting in enhanced data accuracy and operational efficiency.",
      "Contributed to the successful transition of over 6,000 users from cumulative to collaborative forecasting, significantly improving the sales forecasting experience.",
      "Led the migration of UI components from Salesforce Classic to Lightning, developing modular components that enhanced user experience and increased team productivity.",
      "Developed a generic quick action for deep cloning of records and their related child records, streamlining complex business workflows.",
      "Participated in the Renewals Console UI enhancement project, delivering improved usability and performance for end users.",
      "Conceptualized and implemented a tailored deal alert solution, increasing the visibility of high-value opportunities and driving higher conversion rates.",
    ],
  },
  {
    company: "G/O Digital (TEGNA Company)",
    location: "Phoenix, AZ",
    period: "December 2014 – June 2016",
    title: "Salesforce Developer",
    description:
      "G/O Digital a TEGNA Company. It is a leading digital marketing solution provider. Helps local business by providing marketing solutions like Facebook Ads, Email campaigns, Google Ads, Email-Retargeting etc.",
    achievements: [
      "Led the Billing Standardization Project, developing a fully custom Salesforce solution to optimize and automate invoicing processes.",
      "Developed and implemented outbound web services using Apex, enabling seamless integration between Salesforce and internal business systems.",
      "Designed and executed custom batch processes to identify, deduplicate, and merge duplicate contacts, ensuring data integrity across the organization.",
      "Conducted thorough analysis and evaluation of AppExchange tools for data masking and seeding, supporting secure and efficient data management in Dev and Dev Pro sandboxes.",
      "Created a customized 'Add Product' interface, providing SDRs and BDRs with detailed product information and significantly enhancing Sales Operations team productivity.",
      "Collaborated with the finance department to deliver multiple enhancements within Sales and Service Cloud, streamlining workflows and improving overall user efficiency.",
      "Configured and maintained Workflow Rules, Approval Processes, Validation Rules, Tasks, Email Alerts, Field Updates, and Outbound Messages to support robust workflow automation and approvals.",
    ],
  },
]

export function Experience() {
  return (
    <section id="experience" className="py-16 md:py-24 bg-secondary/20">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12">Experience</h2>
          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <Card key={index} className="p-6 md:p-8 hover:shadow-lg transition-shadow">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <Building2 className="h-5 w-5 text-primary" />
                      <h3 className="text-xl font-bold text-foreground">{exp.company}</h3>
                    </div>
                    <p className="text-lg font-semibold text-primary mb-1">{exp.title}</p>
                    <p className="text-sm text-muted-foreground">{exp.location}</p>
                  </div>
                  <Badge variant="outline" className="flex items-center gap-1 whitespace-nowrap">
                    <Calendar className="h-3 w-3" />
                    {exp.period}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground italic mb-4 leading-relaxed">{exp.description}</p>
                <ul className="space-y-2">
                  {exp.achievements.map((achievement, i) => (
                    <li key={i} className="flex gap-3 text-sm text-foreground/90 leading-relaxed">
                      <span className="text-primary mt-1.5">•</span>
                      <span>{achievement}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
