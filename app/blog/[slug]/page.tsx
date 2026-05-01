import { notFound } from "next/navigation";
import Link from "next/link";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { blogPosts, getPostBySlug } from "@/lib/blog-data";
import { ArrowLeft, Calendar, Clock } from "lucide-react";
import type { Metadata } from "next";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return {
      title: "Post Not Found",
    };
  }

  return {
    title: `${post.title} | Blog`,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  // Simple markdown-like rendering
  const renderContent = (content: string) => {
    const lines = content.split("\n");
    const elements: React.ReactNode[] = [];
    let inCodeBlock = false;
    let codeContent: string[] = [];
    let codeLanguage = "";

    lines.forEach((line, index) => {
      // Code block start
      if (line.startsWith("```") && !inCodeBlock) {
        inCodeBlock = true;
        codeLanguage = line.slice(3);
        codeContent = [];
        return;
      }

      // Code block end
      if (line.startsWith("```") && inCodeBlock) {
        inCodeBlock = false;
        elements.push(
          <pre
            key={`code-${index}`}
            className="bg-secondary rounded-lg p-4 overflow-x-auto my-4 text-sm"
          >
            <code className="text-foreground font-mono">
              {codeContent.join("\n")}
            </code>
          </pre>
        );
        return;
      }

      // Inside code block
      if (inCodeBlock) {
        codeContent.push(line);
        return;
      }

      // H2 headers
      if (line.startsWith("## ")) {
        elements.push(
          <h2
            key={`h2-${index}`}
            className="text-2xl font-bold text-foreground mt-8 mb-4"
          >
            {line.slice(3)}
          </h2>
        );
        return;
      }

      // H3 headers
      if (line.startsWith("### ")) {
        elements.push(
          <h3
            key={`h3-${index}`}
            className="text-xl font-semibold text-foreground mt-6 mb-3"
          >
            {line.slice(4)}
          </h3>
        );
        return;
      }

      // List items
      if (line.startsWith("- ")) {
        elements.push(
          <li
            key={`li-${index}`}
            className="text-muted-foreground ml-4 list-disc"
          >
            {line.slice(2)}
          </li>
        );
        return;
      }

      // Numbered list items
      if (/^\d+\.\s/.test(line)) {
        elements.push(
          <li
            key={`ol-${index}`}
            className="text-muted-foreground ml-4 list-decimal"
          >
            {line.replace(/^\d+\.\s/, "")}
          </li>
        );
        return;
      }

      // Table handling (simple)
      if (line.startsWith("|")) {
        // Skip table separator lines
        if (line.includes("---")) return;

        const cells = line
          .split("|")
          .filter((cell) => cell.trim())
          .map((cell) => cell.trim());

        elements.push(
          <div
            key={`table-${index}`}
            className="grid grid-cols-4 gap-2 text-sm py-2 border-b border-border"
          >
            {cells.map((cell, i) => (
              <span
                key={i}
                className={i === 0 ? "text-foreground font-medium" : "text-muted-foreground"}
              >
                {cell}
              </span>
            ))}
          </div>
        );
        return;
      }

      // Regular paragraph
      if (line.trim()) {
        // Handle inline code
        const processedLine = line.split(/(`[^`]+`)/).map((part, i) => {
          if (part.startsWith("`") && part.endsWith("`")) {
            return (
              <code
                key={i}
                className="bg-secondary px-1.5 py-0.5 rounded text-primary text-sm font-mono"
              >
                {part.slice(1, -1)}
              </code>
            );
          }
          // Handle bold text
          return part.split(/(\*\*[^*]+\*\*)/).map((subpart, j) => {
            if (subpart.startsWith("**") && subpart.endsWith("**")) {
              return (
                <strong key={`${i}-${j}`} className="text-foreground font-semibold">
                  {subpart.slice(2, -2)}
                </strong>
              );
            }
            return subpart;
          });
        });

        elements.push(
          <p key={`p-${index}`} className="text-muted-foreground mb-4 leading-relaxed">
            {processedLine}
          </p>
        );
      }
    });

    return elements;
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 pt-20">
        <article className="mx-auto max-w-3xl px-6 py-12">
          {/* Back Button */}
          <Button asChild variant="ghost" className="mb-8 -ml-4">
            <Link href="/blog">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Blog
            </Link>
          </Button>

          {/* Post Header */}
          <header className="mb-8">
            <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground mb-4">
              <span className="flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                {new Date(post.date).toLocaleDateString("en-US", {
                  month: "long",
                  day: "numeric",
                  year: "numeric",
                })}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                {post.readTime}
              </span>
            </div>

            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4 leading-tight text-balance">
              {post.title}
            </h1>

            <p className="text-lg text-muted-foreground mb-6">{post.excerpt}</p>

            <div className="flex flex-wrap gap-2">
              <Badge>{post.category}</Badge>
              {post.tags.map((tag) => (
                <Badge key={tag} variant="outline">
                  {tag}
                </Badge>
              ))}
            </div>
          </header>

          {/* Post Content */}
          <div className="prose prose-invert max-w-none">
            {renderContent(post.content)}
          </div>

          {/* Post Footer */}
          <footer className="mt-12 pt-8 border-t border-border">
            <p className="text-muted-foreground text-center">
              Thanks for reading! Feel free to reach out if you have any
              questions.
            </p>
          </footer>
        </article>
      </main>
      <Footer />
    </div>
  );
}
