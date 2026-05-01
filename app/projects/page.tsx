import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github, Star } from "lucide-react";

const projects = [
  {
    title: "ParkVision – Optimized Parking System",
    description:
      "A web-based parking system for slot booking and real-time parking verification. Features YOLO-based object detection on CCTV footage to identify vehicles and detect unauthorized parking. Integrated Twilio API to send automated SMS notifications for booking confirmation and parking updates.",
    tech: ["Python", "YOLO", "Computer Vision", "Twilio API", "Web Development"],
    github: "https://github.com/Vigneswar-Ravichandran/projects",
    featured: true,
    type: "Project",
  },
  {
    title: "Explain-It-Simply AI",
    description:
      "A Generative AI application that explains complex topics in simple, age-appropriate language based on user preference. Users provide a topic and choose their level (child, student, expert), and the AI generates a tailored, easy-to-understand explanation using a language model.",
    tech: ["Python", "Generative AI", "LLM", "NLP", "Web Development"],
    github: "https://github.com/Vigneswar-Ravichandran/projects",
    featured: true,
    type: "Project",
  },
  {
    title: "Loan Approval ML Model",
    description:
      "A machine learning model that predicts loan approval outcomes based on applicant financial data. Trained on real-world datasets with feature engineering, data preprocessing, and comparison of multiple classification algorithms to achieve optimal accuracy.",
    tech: ["Python", "Machine Learning", "scikit-learn", "Pandas", "Data Analysis"],
    github: "https://github.com/Vigneswar-Ravichandran/projects",
    featured: true,
    type: "Project",
  },
  {
    title: "Cisco Networking Academy – Internship",
    description:
      "Designed and implemented a hierarchical network topology using Cisco Packet Tracer with proper subnetting and IP allocation. Simulated real-world scenarios including connectivity, routing, and traffic validation to ensure optimal network performance.",
    tech: ["Cisco Packet Tracer", "Networking", "Subnetting", "IP Allocation", "Routing"],
    github: "https://github.com/Vigneswar-Ravichandran/projects",
    featured: true,
    type: "Internship",
    period: "Jul 2025 – Sep 2025",
  },
];

export default function ProjectsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 pt-20">
        <div className="mx-auto max-w-4xl px-6 py-12">

          {/* Page Header */}
          <div className="mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Projects &amp; Experience
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl">
              Real-world projects and hands-on experience I&apos;ve gained while
              learning modern technologies and solving practical problems.
            </p>
          </div>

          {/* Featured Projects */}
          <div className="mb-12">
            <h2 className="text-xl font-semibold text-foreground mb-6 flex items-center gap-2">
              <Star className="h-5 w-5 text-primary" />
              Featured Projects &amp; Experience
            </h2>
            <div className="grid gap-6">
              {projects
                .filter((p) => p.featured)
                .map((project) => (
                  <div
                    key={project.title}
                    className="rounded-lg border border-primary/30 bg-card p-6 hover:border-primary/60 transition-colors"
                  >
                    <div className="flex flex-wrap items-center gap-3 mb-3">
                      <h3 className="text-xl font-semibold text-foreground">
                        {project.title}
                      </h3>
                      <Badge variant="secondary" className="text-xs">
                        {project.type}
                      </Badge>
                      {project.period && (
                        <span className="text-xs text-muted-foreground font-mono">
                          {project.period}
                        </span>
                      )}
                    </div>
                    <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tech.map((tech) => (
                        <Badge key={tech} variant="secondary" className="text-xs">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                    <div className="flex gap-3">
                      <Button asChild size="sm" variant="outline">
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Github className="mr-2 h-4 w-4" />
                          View on GitHub
                        </a>
                      </Button>
                    </div>
                  </div>
                ))}
            </div>
          </div>

          {/* Skills Highlight */}
          <div className="rounded-lg border border-border bg-card p-6 mb-12">
            <h2 className="text-xl font-semibold text-foreground mb-4">
              Key Technical Skills
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
              {[
                { label: "Languages", value: "Python, Java, C, SQL" },
                { label: "Web Dev", value: "HTML, CSS, JavaScript, React" },
                { label: "ML & AI", value: "YOLO, Computer Vision" },
                { label: "Networking", value: "Cisco Packet Tracer, Routing" },
                { label: "APIs", value: "Twilio, REST APIs" },
                { label: "Security", value: "Cyber Security, Ethical Hacking" },
              ].map((item) => (
                <div key={item.label} className="space-y-1">
                  <p className="text-primary text-xs font-semibold uppercase tracking-wider">
                    {item.label}
                  </p>
                  <p className="text-muted-foreground">{item.value}</p>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="mt-12 text-center py-8 border-t border-border">
            <p className="text-muted-foreground mb-4">
              Want to see more? Check out my GitHub profile for all my work.
            </p>
            <Button asChild variant="outline">
              <a
                href="https://github.com/Vigneswar-Ravichandran/projects"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github className="mr-2 h-4 w-4" />
                View GitHub Profile
              </a>
            </Button>
          </div>

        </div>
      </main>
      <Footer />
    </div>
  );
}
