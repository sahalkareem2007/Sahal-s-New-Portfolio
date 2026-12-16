import { useEffect, useState } from 'react';
import { ArrowUpRight, Award, Cpu, X } from 'lucide-react';
import { ACHIEVEMENT, PROJECTS, ProjectItem } from '../data/portfolioData';

function HandwashConceptVisual() {
  return (
    <div className="w-full h-full bg-slate-100 flex items-center justify-center p-6 sm:p-8 select-none">
      <div className="w-full max-w-[260px] rounded-2xl bg-slate-900 p-3 shadow-sm border border-slate-800">
        <div className="rounded-xl bg-white p-4 space-y-3">
          <div className="flex items-center justify-between text-[11px] font-medium text-slate-500">
            <span>Handwash Reminder</span>
            <span className="text-blue-600">Daily Schedule</span>
          </div>

          <div className="rounded-lg bg-slate-50 border border-slate-200 p-3 flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-slate-900">Wash Timer</p>
              <p className="text-[11px] text-slate-500 mt-0.5">Recommended duration</p>
            </div>
            <span className="text-lg font-bold text-blue-600 tabular-nums">00:20</span>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs py-1.5 border-b border-slate-100">
              <span className="text-slate-700 font-medium">Morning Prompt</span>
              <span className="text-slate-500 tabular-nums">08:00 AM</span>
            </div>
            <div className="flex items-center justify-between text-xs py-1.5 border-b border-slate-100">
              <span className="text-slate-700 font-medium">Midday Prompt</span>
              <span className="text-slate-500 tabular-nums">01:30 PM</span>
            </div>
            <div className="flex items-center justify-between text-xs py-1">
              <span className="text-slate-700 font-medium">Evening Prompt</span>
              <span className="text-slate-500 tabular-nums">06:00 PM</span>
            </div>
          </div>

          <div className="pt-1">
            <div className="w-full py-2 rounded-lg bg-slate-900 text-white text-center text-[11px] font-medium">
              Mark Handwash Complete
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProjectsAchievementsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!selectedProject) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject]);

  return (
    <>
      {/* Section 5: Academic Projects */}
      <section id="projects" className="bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="max-w-xl">
            <p className="text-sm font-medium text-blue-600">Academic Projects</p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance">
              Practical hardware and application work.
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
            {PROJECTS.map((project) => (
              <article
                key={project.id}
                className="group flex flex-col rounded-xl border border-slate-200 bg-white overflow-hidden transition-transform duration-150 hover:-translate-y-0.5 hover:border-slate-300"
              >
                {/* 4:3 Visual Container */}
                <div className="aspect-[4/3] w-full overflow-hidden border-b border-slate-200 bg-slate-100">
                  {project.visualType === 'photo' && project.imageSrc && !failedImages[project.id] ? (
                    <img
                      src={project.imageSrc}
                      alt={project.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                      }
                      className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-[1.02]"
                    />
                  ) : project.visualType === 'handwash-ui' ? (
                    <HandwashConceptVisual />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-slate-100 text-slate-700">
                      <Cpu className="w-9 h-9 text-blue-600 mb-2" />
                      <p className="text-sm font-semibold text-slate-900">{project.title}</p>
                    </div>
                  )}
                </div>

                {/* Card Body */}
                <div className="p-6 sm:p-7 flex flex-col flex-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span className="font-medium text-blue-600 tabular-nums">{project.index}</span>
                    {project.metadata.map((item) => (
                      <span key={item} className="inline-flex items-center gap-2">
                        <span aria-hidden="true">·</span>
                        <span>{item}</span>
                      </span>
                    ))}
                  </div>

                  <h3 className="mt-2.5 text-xl font-bold text-slate-900 leading-snug">
                    {project.title}
                  </h3>

                  <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
                    {project.summary}
                  </p>

                  <ul className="mt-4 space-y-2 text-sm text-slate-600 flex-1">
                    {project.highlights.map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 pt-5 border-t border-slate-200 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-900 hover:text-blue-600 transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 rounded-sm"
                    >
                      <span>View Project Details</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 6: Achievements */}
      <section id="achievements" className="bg-slate-50 border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="rounded-xl bg-slate-900 text-white p-8 sm:p-10 lg:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8">
                <div className="flex flex-wrap items-center gap-2 text-sm font-medium text-blue-300">
                  <span>Achievements</span>
                  <span aria-hidden="true" className="text-slate-500">·</span>
                  <span>{ACHIEVEMENT.participants}</span>
                </div>

                <h2 className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-white text-balance">
                  {ACHIEVEMENT.position} — {ACHIEVEMENT.title}
                </h2>

                <p className="mt-4 text-base text-slate-300 leading-relaxed max-w-2xl">
                  {ACHIEVEMENT.description}
                </p>
              </div>

              <div className="lg:col-span-4 lg:border-l lg:border-slate-800 lg:pl-8 space-y-4">
                <div className="w-11 h-11 rounded-lg bg-blue-600 text-white flex items-center justify-center">
                  <Award className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-400">Presented Project</p>
                  <p className="mt-1 text-base font-semibold text-white">{ACHIEVEMENT.project}</p>
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-400">Competition Scale</p>
                  <p className="mt-1 text-base font-semibold text-white tabular-nums">
                    12 Participating Universities
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="w-full max-w-2xl rounded-xl bg-white border border-slate-200 shadow-xl overflow-hidden"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 px-6 py-5 border-b border-slate-200">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  <span className="font-medium text-blue-600 tabular-nums">
                    {selectedProject.index}
                  </span>
                  {selectedProject.metadata.map((item) => (
                    <span key={item} className="inline-flex items-center gap-2">
                      <span aria-hidden="true">·</span>
                      <span>{item}</span>
                    </span>
                  ))}
                </div>
                <h3
                  id="project-modal-title"
                  className="mt-1 text-xl font-bold text-slate-900"
                >
                  {selectedProject.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="w-10 h-10 rounded-lg border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-50 flex items-center justify-center shrink-0 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-5">
              <div className="aspect-[16/9] w-full rounded-lg overflow-hidden border border-slate-200 bg-slate-100">
                {selectedProject.visualType === 'photo' &&
                selectedProject.imageSrc &&
                !failedImages[selectedProject.id] ? (
                  <img
                    src={selectedProject.imageSrc}
                    alt={selectedProject.imageAlt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <HandwashConceptVisual />
                )}
              </div>

              <p className="text-base text-slate-700 leading-relaxed">{selectedProject.summary}</p>

              <div>
                <h4 className="text-sm font-semibold text-slate-900">Key Implementation Notes</h4>
                <ul className="mt-3 space-y-2 text-sm text-slate-600">
                  {selectedProject.highlights.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex justify-end">
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="px-4 py-2 text-sm font-medium text-white bg-slate-900 rounded-lg hover:bg-blue-600 transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
