const skills = [
  {
    category: "Languages",
    items: ["Python", "Java", "C", "SQL"],
  },
  {
    category: "Web Development",
    items: ["HTML", "CSS", "JavaScript", "React", "Next.js"],
  },
  {
    category: "Specializations",
    items: ["App Development", "Machine Learning", "Cyber Security"],
  },
  {
    category: "Networking & Tools",
    items: ["Cisco Packet Tracer", "Networking", "Git", "VS Code", "Twilio API"],
  },
];

export function SkillsSection() {
  return (
    <section className="py-16 border-t border-border">
      <div className="mb-8">
        <h2 className="text-2xl md:text-3xl font-bold text-foreground">
          Tech Stack
        </h2>
        <p className="text-muted-foreground mt-1">
          Technologies I work with
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {skills.map((skill) => (
          <div
            key={skill.category}
            className="rounded-lg border border-border bg-card p-5"
          >
            <h3 className="text-primary font-semibold mb-3 text-sm uppercase tracking-wider">
              {skill.category}
            </h3>
            <ul className="space-y-2">
              {skill.items.map((item) => (
                <li
                  key={item}
                  className="text-muted-foreground text-sm flex items-center gap-2"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-primary/50" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
