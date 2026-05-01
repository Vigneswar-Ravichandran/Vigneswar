import Image from "next/image";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Github,
  Linkedin,
  Mail,
  MapPin,
  GraduationCap,
  Award,
  BookOpen,
} from "lucide-react";

const timeline = [
  {
    year: "2023 – Present",
    title: "B.E. in Computer Science and Engineering",
    place: "Sri Sairam Engineering College, Chennai",
    description:
      "Pursuing my undergraduate degree with a CGPA of 8.81. Focused on programming, databases, web technologies, networking, and machine learning.",
  },
];

const certifications = [
  "Cisco Networking Essentials",
  "NPTEL Topper – Top 1% in Introduction to Internet of Things",
  "NPTEL Topper – Top 2% in Ethical Hacking",
  "NPTEL Topper – Top 5% in Programming in Java",
];

const interests = [
  "Web Development",
  "Machine Learning",
  "Cyber Security",
  "Networking",
  "App Development",
  "Open Source",
  "IoT",
  "Building Side Projects",
];

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 pt-20">
        <div className="mx-auto max-w-4xl px-6 py-12">

          {/* Hero Section */}
          <div className="mb-16">
            <div className="flex flex-col md:flex-row gap-8 items-start">
              {/* Real Photo Avatar */}
              <div className="w-32 h-32 md:w-40 md:h-40 rounded-full border-2 border-primary flex-shrink-0 relative overflow-hidden shadow-lg shadow-primary/20">
                <Image
                  src="/profile.jpg"
                  alt="Vigneswar R"
                  fill
                  className="object-cover object-[center_top]"
                  sizes="(max-width: 768px) 128px, 160px"
                  priority
                />
              </div>

              <div className="flex-1">
                <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-2">
                  Vigneswar R
                </h1>
                <p className="text-lg text-primary font-medium mb-4">
                  CSE Student &amp; Developer
                </p>
                <p className="text-lg text-muted-foreground mb-4 leading-relaxed">
                  Passionate Computer Science &amp; Engineering student at{" "}
                  <span className="text-foreground font-medium">
                    Sri Sairam Engineering College, Chennai
                  </span>
                  . Hands-on experience building real-world projects using modern
                  tools and frameworks. Renowned for consistency, quick learning,
                  and effective teamwork.
                </p>
                <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <MapPin className="h-4 w-4" />
                    Chennai, India 600044
                  </span>
                  <span className="flex items-center gap-1">
                    <GraduationCap className="h-4 w-4" />
                    B.E. CSE – Expected May 2027
                  </span>
                  <span className="flex items-center gap-1">
                    <BookOpen className="h-4 w-4" />
                    CGPA: 8.81
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Bio Section */}
          <section className="mb-16">
            <h2 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-2">
              <span className="text-primary">{">"}</span>
              My Story
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                My journey into programming began during my first year of engineering.
                What started as a curriculum requirement quickly became a passion —
                the ability to create real-world solutions from lines of code fascinated me.
              </p>
              <p>
                I have hands-on experience with programming languages like Python, Java,
                and C, along with web technologies and databases. I built ParkVision — an
                optimized parking system that uses YOLO-based object detection and Twilio
                SMS integration — which taught me how to bridge hardware and software.
              </p>
              <p>
                During my internship at Cisco Networking Academy, I designed and implemented
                hierarchical network topologies using Cisco Packet Tracer with proper
                subnetting and IP allocation. I also simulated real-world connectivity,
                routing, and traffic validation scenarios.
              </p>
              <p>
                Beyond projects, I hold multiple NPTEL certifications including being a Top 1%
                performer in IoT, Top 2% in Ethical Hacking, and Top 5% in Java. I am eager
                to contribute to innovative and impactful solutions.
              </p>
            </div>
          </section>

          {/* Education Timeline */}
          <section className="mb-16">
            <h2 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-2">
              <span className="text-primary">{">"}</span>
              Education
            </h2>
            <div className="space-y-6">
              {timeline.map((item, index) => (
                <div
                  key={index}
                  className="relative pl-6 border-l-2 border-border hover:border-primary transition-colors"
                >
                  <div className="absolute -left-[9px] top-0 h-4 w-4 rounded-full bg-card border-2 border-primary" />
                  <div className="pb-6">
                    <span className="text-sm text-primary font-mono">
                      {item.year}
                    </span>
                    <h3 className="text-lg font-semibold text-foreground mt-1">
                      {item.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">{item.place}</p>
                    <p className="text-muted-foreground mt-2 text-sm">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Certifications */}
          <section className="mb-16">
            <h2 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-2">
              <span className="text-primary">{">"}</span>
              Certifications
            </h2>
            <div className="space-y-3">
              {certifications.map((cert) => (
                <div
                  key={cert}
                  className="flex items-center gap-3 rounded-lg border border-border bg-card p-4 hover:border-primary/50 transition-colors"
                >
                  <Award className="h-5 w-5 text-primary flex-shrink-0" />
                  <span className="text-muted-foreground text-sm">{cert}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Interests */}
          <section className="mb-16">
            <h2 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-2">
              <span className="text-primary">{">"}</span>
              Interests
            </h2>
            <div className="flex flex-wrap gap-3">
              {interests.map((interest) => (
                <Badge
                  key={interest}
                  variant="secondary"
                  className="text-sm py-2 px-4"
                >
                  {interest}
                </Badge>
              ))}
            </div>
          </section>

          {/* Contact Section */}
          <section className="rounded-lg border border-border bg-card p-8">
            <h2 className="text-2xl font-bold text-foreground mb-4">
              Get in Touch
            </h2>
            <p className="text-muted-foreground mb-6">
              I&apos;m always open to discussing new projects, internship opportunities, or
              just having a chat about technology. Feel free to reach out!
            </p>
            <div className="flex flex-wrap gap-4">
              <Button asChild>
                <a href="mailto:vigneswar.r2005@gmail.com">
                  <Mail className="mr-2 h-4 w-4" />
                  vigneswar.r2005@gmail.com
                </a>
              </Button>
              <Button asChild variant="outline">
                <a
                  href="https://linkedin.com/in/vigneswar-r-6f056129a"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Linkedin className="mr-2 h-4 w-4" />
                  LinkedIn
                </a>
              </Button>
              <Button asChild variant="outline">
                <a
                  href="https://github.com/Vigneswar-Ravichandran/projects"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Github className="mr-2 h-4 w-4" />
                  GitHub
                </a>
              </Button>
            </div>
          </section>

        </div>
      </main>
      <Footer />
    </div>
  );
}
