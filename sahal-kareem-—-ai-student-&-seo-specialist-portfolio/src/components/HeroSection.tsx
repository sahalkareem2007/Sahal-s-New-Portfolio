import { useState } from 'react';
import { ArrowRight, BookOpen } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

const HERO_IMAGE_SRC = '/src/assets/images/hero_ai_study_desk_1797402254484.jpg';

const ACADEMIC_FACTS = [
  { label: 'University', value: PERSONAL_INFO.university },
  { label: 'Degree Program', value: PERSONAL_INFO.shortDegree },
  { label: 'Current Standing', value: PERSONAL_INFO.semester },
  { label: 'Expected Graduation', value: PERSONAL_INFO.expectedGraduation },
] as const;

export function HeroSection() {
  const [imageError, setImageError] = useState(false);

  return (
    <section id="home" className="bg-white border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-12 lg:pt-16 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Typographic Hierarchy */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="flex flex-wrap items-center gap-2 text-sm font-medium text-blue-600 mb-4">
              <span>{PERSONAL_INFO.profession}</span>
              <span aria-hidden="true" className="text-slate-400">·</span>
              <span className="text-slate-600">{PERSONAL_INFO.university}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 leading-[1.15] text-balance max-w-2xl">
              {PERSONAL_INFO.name}
            </h1>

            <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
              I am a 5th-semester Bachelor of Science in Artificial Intelligence student and SEO
              specialist focused on building practical technical projects, exploring AI tools, and
              developing structured problem-solving skills.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-white bg-slate-900 rounded-lg hover:bg-blue-600 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              >
                <span>Explore Academic Projects</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#about"
                className="inline-flex items-center px-5 py-3 text-sm font-medium text-slate-700 bg-slate-50 border border-slate-200 rounded-lg hover:text-slate-900 hover:border-slate-300 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              >
                Read About Me
              </a>
            </div>
          </div>

          {/* Right Column: Matching-Height Studio Visual */}
          <div className="lg:col-span-5">
            <div className="relative h-64 sm:h-80 lg:h-full min-h-[280px] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
              {!imageError ? (
                <img
                  src={HERO_IMAGE_SRC}
                  alt="Minimalist Artificial Intelligence student study desk with laptop and technical notebook"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-slate-50 text-slate-700">
                  <BookOpen className="w-10 h-10 text-blue-600 mb-3" />
                  <p className="text-base font-semibold text-slate-900">{PERSONAL_INFO.name}</p>
                  <p className="text-sm text-slate-600 mt-1">{PERSONAL_INFO.profession}</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Academic Snapshot Strip */}
        <div className="mt-12 pt-8 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {ACADEMIC_FACTS.map((fact) => (
            <div key={fact.label}>
              <p className="text-xs font-medium text-slate-500">{fact.label}</p>
              <p className="mt-1 text-base font-semibold text-slate-900 tabular-nums">
                {fact.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
