import type { Metadata } from "next";
import { HeroSection } from "@/components/sections/HeroSection";
import { IdentitySection } from "@/components/sections/IdentitySection";
import { VisionPillars } from "@/components/sections/VisionPillars";
import { ProgramsShowcase } from "@/components/sections/ProgramsShowcase";
import { OpenRegistrationsSection } from "@/components/sections/OpenRegistrationsSection";
import {
  ClosingCta,
  HomeChapters,
  HomeLeadership,
  HomeNews,
} from "@/components/sections/HomeSections";
import { newsItems as fallbackNews } from "@/data/news";
import { fetchPublicHeroStats } from "@/lib/api/hero-stats";
import { fetchPublicNews } from "@/lib/api/news";
import { fetchOpenPublicPrograms } from "@/lib/api/program";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
  openGraph: {
    url: "https://pbara.org.ng",
  },
};

export default async function HomePage() {
  const [news, heroStats, openPrograms] = await Promise.all([
    fetchPublicNews(),
    fetchPublicHeroStats(),
    fetchOpenPublicPrograms(),
  ]);
  const newsItems = news.length > 0 ? news : fallbackNews;

  return (
    <>
      <HeroSection stats={heroStats} />
      <IdentitySection />
      <VisionPillars />
      <ProgramsShowcase />
      <OpenRegistrationsSection
        programs={openPrograms.slice(0, 3)}
        totalCount={openPrograms.length}
      />
      <HomeLeadership />
      <HomeChapters />
      <HomeNews items={newsItems.slice(0, 3)} />
      <ClosingCta />
    </>
  );
}
