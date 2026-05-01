import { Github, Linkedin, Mail } from "lucide-react";

const socials = [
  { name: "GitHub", href: "https://github.com/Vigneswar-Ravichandran/projects", icon: Github },
  { name: "LinkedIn", href: "https://linkedin.com/in/vigneswar-r-61056129a", icon: Linkedin },
  { name: "Email", href: "mailto:vigneswar.r2005@gmail.com", icon: Mail },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-4xl px-6 py-12">
        <div className="flex flex-col items-center gap-6 md:flex-row md:justify-between">
          <div className="text-center md:text-left">
            <p className="text-sm font-semibold text-foreground">Vigneswar R</p>
            <p className="text-sm text-muted-foreground mt-1">
              CSE Student · Sri Sairam Engineering College, Chennai
            </p>
            <p className="text-sm text-muted-foreground mt-1">
              Building innovative solutions, one line of code at a time.
            </p>
          </div>
          <div className="flex items-center gap-4">
            {socials.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground transition-colors hover:text-primary"
                aria-label={social.name}
              >
                <social.icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>
        <div className="mt-8 text-center">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Vigneswar R. All rights reserved. Made with Next.js
          </p>
        </div>
      </div>
    </footer>
  );
}
