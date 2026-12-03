import { Hero } from "@/components/home/Hero";
import { Marquee } from "@/components/home/Marquee";
import { AboutSection } from "@/components/home/AboutSection";
import { LessonsEventsSection } from "@/components/home/LessonsEventsSection";
import { ResultsSection } from "@/components/home/ResultsSection";
import { NewsPreview } from "@/components/home/NewsPreview";
import { ContactCta } from "@/components/home/ContactCta";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />
      <AboutSection />
      <LessonsEventsSection />
      <ResultsSection />
      <NewsPreview />
      <ContactCta />
    </>
  );
}
