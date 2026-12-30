import { HeroSection } from '@/sections/HeroSection';
import { AboutSection } from '@/sections/AboutSection';
import { ProjectsSection } from '@/sections/ProjectsSection';
import { ExperienceSection } from '@/sections/ExperienceSection';
import { LeadershipSection } from '@/sections/LeadershipSection';
import { DesignsSection } from '@/sections/DesignsSection';
import { SkillsSection } from '@/sections/SkillsSection';
import { EducationSection } from '@/sections/EducationSection';
import { JourneySection } from '@/sections/JourneySection';
import { SectionDivider } from '@/components/SectionDivider';

export function HomePage() {
  return (
    <main className="relative">
      <HeroSection />
      <SectionDivider index="01" label="About" />
      <AboutSection />
      <SectionDivider index="02" label="Projects" />
      <ProjectsSection />
      <SectionDivider index="03" label="Experience" />
      <ExperienceSection />
      <SectionDivider index="04" label="Leadership" />
      <LeadershipSection />
      <SectionDivider index="05" label="Designs" />
      <DesignsSection />
      <SectionDivider index="06" label="Skills" />
      <SkillsSection />
      <SectionDivider index="07" label="Education" />
      <EducationSection />
      <SectionDivider index="08" label="Process" />
      <JourneySection />
    </main>
  );
}
