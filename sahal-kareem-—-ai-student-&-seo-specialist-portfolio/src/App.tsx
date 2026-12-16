/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutEducationSection } from './components/AboutEducationSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsAchievementsSection } from './components/ProjectsAchievementsSection';
import { ContactFooterSection } from './components/ContactFooterSection';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <AboutEducationSection />
        <SkillsSection />
        <ProjectsAchievementsSection />
        <ContactFooterSection />
      </main>
    </div>
  );
}
