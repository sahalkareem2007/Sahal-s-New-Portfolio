import { useState } from 'react';
import { SKILLS } from '../data/portfolioData';

type SkillFilter = 'all' | 'technical' | 'seo';

export function SkillsSection() {
  const [filter, setFilter] = useState<SkillFilter>('all');

  const visibleSkills =
    filter === 'all' ? SKILLS : SKILLS.filter((skill) => skill.category === filter);

  return (
    <section id="skills" className="bg-slate-50 border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-xl">
            <p className="text-sm font-medium text-blue-600">Skills &amp; Interests</p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance">
              Core technical areas and digital interests.
            </h2>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="group"
            aria-label="Filter skills and interests"
            className="inline-flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg self-start md:self-auto"
          >
            <button
              type="button"
              onClick={() => setFilter('all')}
              className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                filter === 'all'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              All ({SKILLS.length})
            </button>
            <button
              type="button"
              onClick={() => setFilter('technical')}
              className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                filter === 'technical'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              AI &amp; Technical
            </button>
            <button
              type="button"
              onClick={() => setFilter('seo')}
              className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                filter === 'seo'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              SEO &amp; Marketing
            </button>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleSkills.map((skill) => (
            <article
              key={skill.id}
              className="rounded-xl border border-slate-200 bg-white p-6 transition-transform duration-150 hover:-translate-y-0.5 hover:border-slate-300"
            >
              <div className="flex items-center justify-between gap-3 text-xs text-slate-500">
                <span className="font-medium text-blue-600 tabular-nums">{skill.index}</span>
                <span>{skill.categoryLabel}</span>
              </div>
              <h3 className="mt-3 text-lg font-semibold text-slate-900 leading-snug">
                {skill.title}
              </h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">{skill.summary}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
