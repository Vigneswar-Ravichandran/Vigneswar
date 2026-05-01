import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Code2, Terminal } from "lucide-react";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  return (
    <section className="relative py-20 md:py-28 overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 text-primary/10 text-6xl font-mono">
          {"</>"} 
        </div>
        <div className="absolute bottom-20 right-10 text-primary/10 text-4xl font-mono">
          {"{ }"}
        </div>
      </div>

      <div className="relative flex flex-col-reverse md:flex-row items-center gap-12 md:gap-8">
        
        {/* Text Content */}
        <div className="flex-1">
          <div className="flex items-center gap-2 text-primary mb-4">
            <Terminal className="h-5 w-5" />
            <span className="text-sm font-mono">Hello World!</span>
          </div>

          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 leading-tight">
            <span className="text-balance">
              I&apos;m{" "}
              <span className="text-primary relative inline-block">
                Vigneswar R
                <span className="absolute bottom-1 left-0 w-full h-2 bg-primary/20 -z-10 transform -rotate-1"></span>
              </span>
              <br />
              CSE Student &amp; Developer
            </span>
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mb-8 leading-relaxed">
            Passionate Computer Science &amp; Engineering student at{" "}
            <span className="text-foreground font-medium">
              Sri Sairam Engineering College, Chennai
            </span>
            . I build real-world projects using modern tools, write about tech, and
            love exploring web development, ML, and networking.
          </p>

          <div className="flex flex-wrap gap-4">
            <Button asChild size="lg" className="group">
              <Link href="/blog">
                Read My Blog
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/about">
                <Code2 className="mr-2 h-4 w-4" />
                About Me
              </Link>
            </Button>
          </div>

          {/* Quick stats */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { label: "CGPA", value: "8.81" },
              { label: "Projects", value: "2+" },
              { label: "Certifications", value: "4+" },
              { label: "Years Coding", value: "3+" },
            ].map((stat) => (
              <div key={stat.label} className="text-center md:text-left">
                <div className="text-2xl md:text-3xl font-bold text-primary">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Image Content */}
        <div className="relative w-48 h-48 md:w-80 md:h-80 lg:w-96 lg:h-96 flex-shrink-0 animate-in fade-in zoom-in duration-1000">
          <div className="absolute inset-0 rounded-full bg-primary/20 blur-3xl opacity-50"></div>
          <div className="relative w-full h-full rounded-full border-2 border-primary/50 overflow-hidden shadow-2xl shadow-primary/20">
            <Image
              src="/profile.jpg"
              alt="Vigneswar R"
              fill
              className="object-cover object-[center_top] hover:scale-105 transition-transform duration-700"
              sizes="(max-width: 768px) 192px, (max-width: 1024px) 320px, 384px"
              priority
            />
          </div>
        </div>
        
      </div>
    </section>
  );
}
