import { useState } from 'react';
import { ArrowRight, Award, CalendarDays, ExternalLink, MapPin, Search, Users } from 'lucide-react';
import { professionalChapters, professionalFamilies } from '../data/professionalBodies';

type Chapter = (typeof professionalChapters)[number];
const panel = 'rounded-3xl border border-[#E7D6C1] bg-white p-5 shadow-sm sm:p-7';
const titleStyle = "font-['Playfair_Display',serif] text-2xl font-bold sm:text-3xl";
const linkStyle = 'inline-flex items-center gap-2 font-semibold text-[#632953] underline decoration-[#C79628] underline-offset-4 focus-visible:outline-[#956614]';

function ChapterCards({ chapters }: { chapters: Chapter[] }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {chapters.map(chapter => (
        <li key={chapter.page}>
          <a href={'#' + chapter.page} className="group block h-full overflow-hidden rounded-2xl border border-[#E7D6C1] bg-white shadow-sm hover:border-[#C79628] hover:shadow-card-hover focus-visible:outline-[#956614] motion-safe:transition motion-safe:hover:-translate-y-1">
            <div className="overflow-hidden bg-[#28052B]">
              <img src={chapter.image} alt="" loading="lazy" className="h-32 w-full object-cover motion-safe:transition-transform motion-safe:group-hover:scale-[1.03]" />
            </div>
            <div className="p-5">
              <span className="text-xs font-bold text-[#875811]">{chapter.label}</span>
              <h3 className="mt-1 flex items-start justify-between gap-3 text-lg font-bold">
                {chapter.title}<ArrowRight aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-[#956614]" />
              </h3>
            </div>
          </a>
        </li>
      ))}
    </ul>
  );
}

function ChapterActivities({ events }: { events: Chapter['events'] }) {
  const [query, setQuery] = useState('');
  const [limit, setLimit] = useState(6);
  const search = query.trim().toLowerCase();
  const filtered = events.filter(event => [event.title, event.date, event.venue, event.description].some(value => value.toLowerCase().includes(search)));

  return (
    <section id="chapter-activities" tabIndex={-1} className="scroll-mt-36 rounded-3xl border border-[#E7D6C1] bg-[#F3E8F0] p-4 sm:p-7">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
        <h2 className={titleStyle}>Activities</h2>
        {events.length > 6 && (
          <label className="relative w-full sm:w-64">
            <span className="sr-only">Search activities</span>
            <Search aria-hidden="true" className="absolute left-3 top-3 h-4 w-4 text-[#632953]" />
            <input type="search" value={query} onChange={event => { setQuery(event.target.value); setLimit(6); }} placeholder="Search activities" className="w-full rounded-xl border border-[#E7D6C1] bg-white py-2 pl-9 pr-3 text-sm focus-visible:outline-[#956614]" />
          </label>
        )}
      </div>
      <p role="status" className="sr-only">{filtered.length} matching activities</p>
      {filtered.length ? (
        <ul className="grid gap-3 md:grid-cols-2">
          {filtered.slice(0, limit).map(event => (
            <li key={event.href} className="flex flex-col rounded-2xl border border-[#E7D6C1] bg-white p-5">
              <div className="mb-2 flex flex-wrap gap-x-4 gap-y-1 text-xs font-semibold text-[#632953]">
                {event.date && event.date !== '0000-00-00' && <span className="inline-flex items-center gap-1.5"><CalendarDays aria-hidden="true" className="h-4 w-4" /> {event.date}</span>}
                {event.venue && <span className="inline-flex items-center gap-1.5"><MapPin aria-hidden="true" className="h-4 w-4" /> {event.venue}</span>}
              </div>
              <h3 className="text-lg font-bold">{event.title}</h3>
              {event.description && <p className="mt-2 text-sm leading-relaxed text-[#5F465B]">{event.description}</p>}
              <div className="mt-auto pt-4">
                <a href={event.href} className={linkStyle + ' text-sm'} aria-label={'View event details for ' + event.title}>View event details <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" /></a>
              </div>
            </li>
          ))}
        </ul>
      ) : <p className="rounded-xl bg-white p-4 text-sm">No activities match your search.</p>}
      {limit < filtered.length && (
        <button type="button" onClick={() => setLimit(current => current + 6)} className="mt-5 rounded-full bg-[#28052B] px-5 py-2 text-sm font-semibold text-white hover:bg-[#471746] focus-visible:outline-[#956614]">
          Show more activities
        </button>
      )}
    </section>
  );
}

export function ProfessionalBodiesPage({ page, onNavigate }: { page: string; onNavigate: (page: string) => void }) {
  const chapter = professionalChapters.find(item => item.page === page);
  const isIei = page === 'professional-iei';
  const family = chapter?.family || (isIei ? 'IEI' : '');
  const siblings = professionalChapters.filter(item => family && item.family === family);
  const heading = chapter?.title || (isIei ? 'Institution of Engineers (India)' : 'Professional Bodies');
  const navPage = family === 'IEI' ? 'professional-iei' : family === 'IEEE' ? 'professional-ieee' : page;
  const sections = chapter ? [
    { id: 'chapter-about', label: 'About', show: !!(chapter.about.length || chapter.mission?.length || chapter.vision?.length) },
    { id: 'chapter-team', label: 'Office Bearers', show: !!chapter.team.length },
    { id: 'chapter-activities', label: 'Activities', show: !!chapter.events.length },
  ].filter(item => item.show) : [];

  return (
    <div className="min-h-screen bg-[#FAF7F2] pb-20 text-[#28052B]">
      <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap gap-2 border-b border-[#E7D6C1] pb-4 text-sm">
          <button type="button" onClick={() => onNavigate('departments')} className="hover:underline">Departments</button>
          <span aria-hidden="true">/</span>
          {chapter || isIei ? <><button type="button" onClick={() => onNavigate('professional-bodies')} className="hover:underline">Professional Bodies</button><span aria-hidden="true">/</span><span aria-current="page" className="font-semibold">{chapter?.label || 'IEI'}</span></> : <span aria-current="page" className="font-semibold">Professional Bodies</span>}
        </nav>

        <nav aria-label="Professional Bodies groups" className="mb-5 flex flex-wrap gap-1 rounded-2xl border border-[#E7D6C1] bg-white p-2 shadow-sm">
          {[{ page: 'professional-bodies', label: 'Overview' }, ...professionalFamilies].map(tab => (
            <button key={tab.page} type="button" aria-current={navPage === tab.page ? 'page' : undefined} onClick={() => onNavigate(tab.page)} className="rounded-xl px-3 py-2 text-sm font-semibold hover:bg-[#F5EAF3] focus-visible:outline-[#956614] aria-[current=page]:bg-[#28052B] aria-[current=page]:text-[#F3CF7A]">
              {tab.label}
            </button>
          ))}
        </nav>

        <section className="grid overflow-hidden rounded-3xl border border-[#D4A346]/40 bg-gradient-to-br from-[#28052B] via-[#38103D] to-[#471746] text-white shadow-lg lg:grid-cols-[1.1fr_0.9fr] motion-safe:animate-fade-in">
          <div className="flex flex-col items-start justify-center gap-4 p-7 sm:p-10 lg:p-12">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#F3CF7A]/25 bg-white/10 px-3 py-1 text-xs font-semibold text-[#F3CF7A]"><Award aria-hidden="true" className="h-4 w-4" />{chapter?.discipline || (isIei ? 'IEI student chapters' : 'Student chapters at Jyothi')}</span>
            <h1 className="font-['Playfair_Display',serif] text-3xl font-bold tracking-tight sm:text-5xl">{heading}</h1>
            {!chapter && <p className="max-w-lg text-[#F1DFEC]">{isIei ? 'Find the Institution of Engineers (India) student chapter for your department.' : 'Explore professional societies, meet their office bearers, and discover chapter activities.'}</p>}
          </div>
          <div className="px-7 pb-7 sm:px-10 sm:pb-10 lg:my-auto lg:py-8 lg:pl-0">
            <img src={chapter?.image || '/assets/club_hero.jpg'} alt="" className="aspect-[2/1] w-full rounded-2xl border border-white/20 object-cover shadow-lg" />
          </div>
        </section>

        {family && (
          <nav aria-label={family + ' chapters'} className="mt-5 flex flex-wrap gap-2 rounded-2xl border border-[#E7D6C1] bg-white p-3">
            {siblings.map(item => (
              <button key={item.page} type="button" aria-current={page === item.page ? 'page' : undefined} onClick={() => onNavigate(item.page)} className="rounded-full border border-[#E7D6C1] px-4 py-1.5 text-sm font-semibold hover:bg-[#F5EAF3] focus-visible:outline-[#956614] aria-[current=page]:bg-[#28052B] aria-[current=page]:text-white">{item.label}</button>
            ))}
          </nav>
        )}

        {!chapter && (
          <div className="mt-8 space-y-8">
            {(isIei ? [{ title: 'IEI chapters', chapters: siblings }] : [
              { title: 'IEEE chapters', chapters: professionalChapters.filter(item => item.family === 'IEEE') },
              { title: 'IEI chapters', chapters: professionalChapters.filter(item => item.family === 'IEI') },
              { title: 'Other professional societies', chapters: professionalChapters.filter(item => !item.family) },
            ]).map(group => <section key={group.title}><h2 className={titleStyle + ' mb-4'}>{group.title}</h2><ChapterCards chapters={group.chapters} /></section>)}
          </div>
        )}

        {chapter && (
          <div className="mt-5 space-y-6">
            <nav aria-label="On this chapter page" className="flex flex-wrap items-center gap-2 rounded-2xl border border-[#E7D6C1] bg-white p-3">
              <span className="px-2 text-xs font-bold text-[#632953]">On this page</span>
              {sections.map(section => <button key={section.id} type="button" aria-controls={section.id} className="rounded-full bg-[#FAF7F2] px-3 py-1.5 text-sm font-semibold hover:bg-[#F5EAF3] focus-visible:outline-[#956614]" onClick={() => {
                const target = document.getElementById(section.id);
                target?.focus({ preventScroll: true });
                target?.scrollIntoView();
              }}>{section.label}</button>)}
            </nav>

            {sections.some(section => section.id === 'chapter-about') && (
              <section id="chapter-about" tabIndex={-1} className={panel + ' scroll-mt-36'}>
                <h2 className={titleStyle}>About the chapter</h2>
                <div className="mt-4 flex flex-col-reverse gap-5 sm:flex-row">
                  <div className="flex-1 space-y-3 leading-relaxed text-[#5F465B]">
                    {chapter.about.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
                    {chapter.contact && <a href={'mailto:' + chapter.contact} className={linkStyle}>Email {chapter.contact}</a>}
                  </div>
                  {chapter.logo && <img src={chapter.logo} alt={chapter.label + ' emblem'} loading="lazy" className="h-24 w-32 rounded-xl border border-[#E7D6C1] bg-white object-contain p-2" onError={event => { event.currentTarget.hidden = true; }} />}
                </div>
                {(chapter.mission?.length || chapter.vision?.length) ? (
                  <div className="mt-5 grid gap-3 md:grid-cols-2">
                    {[{ label: 'Mission', content: chapter.mission }, { label: 'Vision', content: chapter.vision }].map(({ label, content }) => content?.length ? (
                      <div key={label} className="rounded-2xl border border-[#E7D6C1] bg-[#FAF7F2] p-4"><h3 className="mb-2 font-bold">{label}</h3>{content.map((paragraph, index) => <p key={index} className="mb-2 text-sm leading-relaxed text-[#5F465B]">{paragraph}</p>)}</div>
                    ) : null)}
                  </div>
                ) : null}
              </section>
            )}

            {!!chapter.team.length && (
              <section id="chapter-team" tabIndex={-1} className={panel + ' scroll-mt-36'}>
                <h2 className={titleStyle}>Office Bearers</h2>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {chapter.team.map((member, index) => (
                    <li key={member.name + index} className="flex items-center gap-3 rounded-2xl border border-[#E7D6C1] bg-[#FAF7F2] p-3 hover:border-[#C79628] motion-safe:transition-colors">
                      <div className="relative h-20 w-16 shrink-0 overflow-hidden rounded-xl bg-[#F3E8F0] text-[#632953]">
                        <Users aria-hidden="true" className="absolute left-5 top-7 h-6 w-6" />
                        {member.image && <img src={member.image} alt="" loading="lazy" className="absolute inset-0 h-full w-full bg-[#F3E8F0] object-contain" onError={event => { event.currentTarget.hidden = true; }} />}
                      </div>
                      <div><h3 className="font-bold">{member.name}</h3><p className="text-sm text-[#5F465B]">{member.role}</p></div>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {!!chapter.events.length && <ChapterActivities key={chapter.page} events={chapter.events} />}
            <a href={chapter.source} className={linkStyle}>View original chapter page <ExternalLink aria-hidden="true" className="h-4 w-4" /></a>
          </div>
        )}
      </div>
    </div>
  );
}
