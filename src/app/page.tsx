import { AboutSection } from "@/components/AboutSection";
import { CertificationsSection } from "@/components/CertificationsSection";
import { EducationSection } from "@/components/EducationSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { HatchedSpacer } from "@/components/HatchedSpacer";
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
      <HatchedSpacer />
      <ProjectsSection />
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
