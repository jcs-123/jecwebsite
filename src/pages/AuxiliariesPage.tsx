import { ArrowRight, BookOpen, Building2 } from 'lucide-react';
import { LibrarySections } from './LibrarySections';
import { AuxiliaryDetail, AuxiliaryDirectory } from './AuxiliaryDetail';
import { auxiliaries } from '../data/auxiliaries';

interface Props {
  page: string;
  onNavigate: (page: string) => void;
}

const primaryAction = 'inline-flex w-fit items-center gap-2 rounded-full bg-[#F3CF7A] px-5 py-2.5 text-sm font-bold text-[#28052B] transition-colors hover:bg-[#FFE2A1] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C79628]';

export function AuxiliariesPage({ page, onNavigate }: Props) {
  const isLibrary = page === 'aux-central-library';
  const entry = auxiliaries.find(item => item.page === page);
  return (
    <div className="min-h-screen bg-[#FAF7F2] pb-20 text-[#28052B]">
      <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-3 border-b border-[#E7D6C1] pb-4 text-sm">
          <Building2 aria-hidden="true" className="h-4 w-4 text-[#956614]" />
          <button type="button" onClick={() => onNavigate('departments')} className="hover:underline">Departments</button>
          <span aria-hidden="true">/</span>
          {entry ? (
            <>
              <button type="button" onClick={() => onNavigate('auxiliaries')} className="hover:underline">Auxiliaries</button>
              <span aria-hidden="true">/</span>
              <span aria-current="page" className="font-semibold">{entry.label}</span>
            </>
          ) : <span aria-current="page" className="font-semibold">Auxiliaries</span>}
        </nav>

        <nav aria-label="Auxiliaries pages" className="mb-6 flex flex-wrap gap-1.5 rounded-2xl border border-[#E7D6C1] bg-white p-2 shadow-sm">
          {[{ page: 'auxiliaries', label: 'Overview' }, ...auxiliaries].map(tab => (
            <button
              key={tab.page}
              type="button"
              aria-current={page === tab.page ? 'page' : undefined}
              onClick={() => onNavigate(tab.page)}
              className="rounded-xl px-3 py-2 text-xs font-semibold hover:bg-[#F5EAF3] focus-visible:outline-[#956614] aria-[current=page]:bg-[#28052B] aria-[current=page]:text-[#F3CF7A] motion-safe:transition-colors"
            >
              {tab.label}
            </button>
          ))}
        </nav>

        {entry && !isLibrary ? <AuxiliaryDetail key={page} entry={entry} /> : (
        <section className="overflow-hidden rounded-3xl border border-[#D4A346]/40 bg-gradient-to-br from-[#28052B] via-[#38103D] to-[#471746] text-white shadow-lg motion-safe:animate-fade-in">
          <div className={`grid ${isLibrary ? 'lg:grid-cols-[1.1fr_0.9fr]' : 'lg:grid-cols-2'}`}>
            <div className="flex flex-col justify-center gap-4 p-7 sm:p-10 lg:p-12">
              {isLibrary && (
                <span className="inline-flex w-fit items-center gap-2 rounded-full border border-[#F3CF7A]/25 bg-white/10 px-3 py-1 text-xs font-semibold text-[#F3CF7A]">
                  <BookOpen aria-hidden="true" className="h-4 w-4 shrink-0" /> Print and digital collections
                </span>
              )}
              <h1 className="font-['Playfair_Display',serif] text-4xl font-bold tracking-tight sm:text-5xl">
                {isLibrary ? <>Central <span className="italic text-[#F3CF7A]">Library</span></> : 'Auxiliaries'}
              </h1>
              <p className="max-w-lg text-base leading-relaxed text-[#F1DFEC]">
                {isLibrary
                  ? 'Browse the print and digital collections, or study in the two-floor library in the administrative block.'
                  : 'Find the campus services that support learning, research, and everyday college life.'}
              </p>
              {!isLibrary && (
                <button type="button" onClick={() => onNavigate('aux-central-library')} className={primaryAction}>
                  Explore Central Library <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </button>
              )}
            </div>
            {isLibrary ? (
              <div className="px-7 pb-7 sm:px-10 sm:pb-10 lg:self-center lg:py-8 lg:pl-0">
                <div className="overflow-hidden rounded-2xl border border-white/20 bg-white/10 shadow-lg">
                  <img
                    src="/assets/central-library/reading-room-editorial.jpg"
                    alt=""
                    className="h-32 w-full object-cover sm:h-40"
                  />
                  <dl className="grid grid-cols-2 gap-2 p-3 sm:grid-cols-4">
                    {[['39,419', 'Volumes'], ['13,437', 'Titles'], ['105', 'Journals'], ['160', 'Seats']].map(([value, label]) => (
                      <div key={label} className="flex flex-col-reverse gap-1 rounded-xl bg-[#28052B]/65 px-2 py-2.5 text-center">
                        <dt className="text-xs text-[#F1DFEC]">{label}</dt>
                        <dd className="text-lg font-bold tabular-nums text-[#F3CF7A] sm:text-xl">{value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            ) : (
              <img src="/assets/library_hero_students.jpg" alt="" className="h-56 w-full object-cover sm:h-72 lg:h-full lg:min-h-72" />
            )}
          </div>
        </section>
        )}

        {isLibrary && <LibrarySections />}
        {!entry && <AuxiliaryDirectory />}
      </div>
    </div>
  );
}
