import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BlogCard } from "@/components/blog-card";
import { blogPosts } from "@/lib/blog-data";

export function RecentPosts() {
  const recentPosts = blogPosts.slice(0, 3);

  return (
    <section className="py-16">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-foreground">
            Recent Posts
          </h2>
          <p className="text-muted-foreground mt-1">
            Latest thoughts and learnings
          </p>
        </div>
        <Link
          href="/blog"
          className="hidden md:flex items-center gap-2 text-primary hover:underline underline-offset-4"
        >
          View all posts
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {recentPosts.map((post) => (
          <BlogCard key={post.slug} post={post} />
        ))}
      </div>

      <Link
        href="/blog"
        className="mt-8 flex md:hidden items-center justify-center gap-2 text-primary hover:underline underline-offset-4"
      >
        View all posts
        <ArrowRight className="h-4 w-4" />
      </Link>
    </section>
  );
}
