import { GraduationCap } from 'lucide-react';
import { ABOUT_ME, PERSONAL_INFO } from '../data/portfolioData';

const EDUCATION_DETAILS = [
  { label: 'Institution', value: PERSONAL_INFO.university },
  { label: 'Degree', value: PERSONAL_INFO.degree },
  { label: 'Field of Study', value: PERSONAL_INFO.field },
  { label: 'Current Semester', value: PERSONAL_INFO.semester },
  { label: 'Expected Graduation', value: PERSONAL_INFO.expectedGraduation },
] as const;

export function AboutEducationSection() {
  return (
    <>
      {/* Section 2: About Me */}
      <section id="about" className="bg-slate-50 border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-4">
              <p className="text-sm font-medium text-blue-600">About Me</p>
              <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance">
                Academic focus and practical learning.
              </h2>
            </div>

            <div className="lg:col-span-8 space-y-5 text-base text-slate-600 leading-relaxed max-w-3xl">
              <p className="text-lg text-slate-800 font-medium leading-relaxed">
                {ABOUT_ME.lead}
              </p>
              <p>{ABOUT_ME.body}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Education */}
      <section id="education" className="bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-4">
              <p className="text-sm font-medium text-blue-600">Education</p>
              <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance">
                Undergraduate studies in Artificial Intelligence.
              </h2>
            </div>

            <div className="lg:col-span-8">
              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-6 sm:p-8">
                <div className="flex items-start justify-between gap-4 pb-6 border-b border-slate-200">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                      <span>Undergraduate Degree</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">Class of {PERSONAL_INFO.expectedGraduation}</span>
                    </div>
                    <h3 className="mt-1.5 text-xl font-bold text-slate-900">
                      {PERSONAL_INFO.degree}
                    </h3>
                    <p className="mt-1 text-base font-medium text-blue-600">
                      {PERSONAL_INFO.university}
                    </p>
                  </div>
                  <div className="w-11 h-11 rounded-lg bg-slate-900 text-white flex items-center justify-center shrink-0">
                    <GraduationCap className="w-5 h-5" aria-hidden="true" />
                  </div>
                </div>

                <dl className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-5">
                  {EDUCATION_DETAILS.map((item) => (
                    <div key={item.label}>
                      <dt className="text-xs font-medium text-slate-500">{item.label}</dt>
                      <dd className="mt-1 text-sm font-semibold text-slate-900 tabular-nums">
                        {item.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
