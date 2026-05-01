import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { HeroSection } from "@/components/hero-section";
import { RecentPosts } from "@/components/recent-posts";
import { SkillsSection } from "@/components/skills-section";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 pt-20">
        <div className="mx-auto max-w-4xl px-6">
          <HeroSection />
          <RecentPosts />
          <SkillsSection />
        </div>
      </main>
      <Footer />
    </div>
  );
}
