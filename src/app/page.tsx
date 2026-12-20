import { AboutSection } from "@/components/AboutSection";
import { CertificationsSection } from "@/components/CertificationsSection";
import { EducationSection } from "@/components/EducationSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { HatchedSpacer } from "@/components/HatchedSpacer";
import { FeaturedSpeaking, Impact, Writing } from "@/components/HomeHighlights";
import { HeroSection } from "@/components/HeroSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { QuoteSection } from "@/components/QuoteSection";
import { SkillsSection } from "@/components/SkillsSection";
import { VideosSection } from "@/components/VideosSection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <HatchedSpacer />
      <AboutSection />
      <Impact />
      <HatchedSpacer />
      <ProjectsSection />
      <HatchedSpacer />
      <FeaturedSpeaking />
      <HatchedSpacer />
      <Writing />
      <HatchedSpacer />
      <VideosSection />
      <HatchedSpacer />
      <ExperienceSection />
      <HatchedSpacer />
      <SkillsSection />
      <HatchedSpacer />
      <EducationSection />
      <HatchedSpacer />
      <CertificationsSection />
      <HatchedSpacer />
      <QuoteSection />
      <HatchedSpacer />
    </>
  );
}
