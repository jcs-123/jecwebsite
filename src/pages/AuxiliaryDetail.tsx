import { ArrowDown, ArrowRight, ChevronDown, ExternalLink, ZoomIn } from 'lucide-react';
import { auxiliaries } from '../data/auxiliaries';
import sourceData from '../data/auxiliarySourceData.json';

type Auxiliary = (typeof auxiliaries)[number];

export function AuxiliaryDirectory() {
  return (
    <section aria-labelledby="auxiliary-directory" className="mt-9">
      <h2 id="auxiliary-directory" className="mb-5 font-['Playfair_Display',serif] text-3xl font-bold">Campus services</h2>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {auxiliaries.map(({ page, label, desc, Icon }) => (
          <li key={page}>
            <a href={'#' + page} className="group flex h-full items-start gap-4 rounded-3xl border border-[#E7D6C1] bg-white p-5 shadow-sm hover:shadow-card-hover hover:border-[#C79628] focus-visible:outline-[#956614] motion-safe:transition motion-safe:hover:-translate-y-1">
              <span className="rounded-xl bg-[#28052B] p-2.5 text-[#F3CF7A]"><Icon aria-hidden="true" className="h-5 w-5" /></span>
              <span className="flex-1">
                <strong className="block font-['Playfair_Display',serif] text-xl">{label}</strong>
                <span className="mt-1 block text-sm text-[#5F465B]">{desc}</span>
              </span>
              <ArrowRight aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-[#956614]" />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function AuxiliaryDetail({ entry }: { entry: Auxiliary }) {
  const { label, page, desc, Icon, image, photo, sections, team, projectTeam, gallery, achievements, source } = entry;
  const sourceLink = 'inline-flex items-center gap-2 font-semibold text-[#632953] underline decoration-[#C79628] underline-offset-4';
  const block = 'rounded-3xl border border-[#E7D6C1] bg-white p-5 shadow-sm sm:p-7';
  const heading = "font-['Playfair_Display',serif] text-2xl font-bold sm:text-3xl";

  const teamTitle = page === 'aux-pta' ? 'Executive Committee 2024-25' : page === 'aux-office' ? 'Office Team' : 'Team Members';
  const sectionLinks = [
    ...(sections ?? []).map(({ title }, index) => ({ id: 'aux-info-' + index, label: title, visible: true })),
    { id: 'aux-photo', label: photo?.label, visible: !!photo },
    { id: 'aux-inventory', label: 'Desktop inventory', visible: page === 'aux-computer-center' },
    { id: 'aux-team', label: teamTitle, visible: !!team },
    { id: 'aux-project-team', label: 'Project Office Team', visible: !!projectTeam },
    { id: 'aux-sports-teams', label: 'Sports teams', visible: !!gallery },
    { id: 'aux-achievements', label: 'Achievements', visible: !!achievements },
  ].filter(item => item.visible);

  return (
    <>
      <section className={`grid overflow-hidden rounded-3xl border border-[#E7D6C1] bg-gradient-to-br from-[#28052B] via-[#38103D] to-[#471746] text-white shadow-lg motion-safe:animate-fade-in ${image ? 'lg:grid-cols-[1.1fr_0.9fr]' : ''}`}>
        <div className="flex flex-col items-start justify-center gap-4 p-7 sm:p-10 lg:p-12">
          <span className="rounded-2xl border border-[#F3CF7A]/30 bg-white/10 p-3 text-[#F3CF7A]">
            <Icon aria-hidden="true" className="h-6 w-6" />
          </span>
          <h1 className="font-['Playfair_Display',serif] text-4xl font-bold sm:text-5xl">{label}</h1>
          <p className="max-w-lg text-[#F1DFEC]">{desc}</p>
        </div>
        {image && (
          <div className="px-7 pb-7 sm:px-10 sm:pb-10 lg:my-auto lg:py-7 lg:pl-0">
            <img src={image} alt="" className="aspect-[2/1] w-full rounded-2xl border border-white/20 object-cover shadow-lg" />
          </div>
        )}
      </section>

      {sectionLinks.length > 1 && (
        <nav aria-label="On this page" className="mt-5 flex flex-wrap items-center gap-2 rounded-2xl border border-[#E7D6C1] bg-white p-3 shadow-sm">
          <span className="inline-flex items-center gap-1.5 px-2 text-xs font-bold text-[#632953]"><ArrowDown aria-hidden="true" className="h-4 w-4" /> On this page</span>
          {sectionLinks.map(({ id, label: sectionLabel }) => (
            <button key={id} type="button" aria-controls={id} className="rounded-full bg-[#FAF7F2] px-3 py-1.5 text-sm font-semibold hover:bg-[#F5EAF3] focus-visible:outline-[#956614]" onClick={() => {
              const target = document.getElementById(id);
              target?.focus({ preventScroll: true });
              target?.scrollIntoView();
            }}>
              {sectionLabel}
            </button>
          ))}
        </nav>
      )}

      <div className="mt-7 grid gap-4 md:grid-cols-2">
        {sections?.map((section, index) => (
          <section key={section.title} id={'aux-info-' + index} tabIndex={-1} className={block + ' min-w-0 scroll-mt-36' + (sections.length % 2 === 1 && index === sections.length - 1 ? ' md:col-span-2' : '')}>
            <h2 className={heading + ' border-b border-[#E7D6C1] pb-3'}>{section.title}</h2>
            {section.text && <p className="mt-3 leading-relaxed text-[#5F465B]">{section.text}</p>}
            {section.items && page === 'aux-syllabus-curriculum' && (
              <div className="mt-4 divide-y divide-[#E7D6C1]">
                {section.items.map((programme, index) => {
                  const links = (section.title === 'B.Tech' ? sourceData.syllabus.btech : sourceData.syllabus.mtech)[index];
                  return (
                    <details key={programme} className="group py-2">
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 rounded-xl px-3 py-2 font-semibold hover:bg-[#FAF7F2] [&::-webkit-details-marker]:hidden">
                        {programme}<ChevronDown aria-hidden="true" className="h-4 w-4 shrink-0 text-[#956614] group-open:rotate-180 motion-safe:transition-transform" />
                      </summary>
                      {links.length ? (
                        <ul className="mt-3 space-y-2 pl-4">
                          {links.map(link => <li key={link.label + link.href}><a href={link.href} className={sourceLink}>{link.label}</a></li>)}
                        </ul>
                      ) : <p className="mt-2 pl-4 text-sm">No documents are listed for this programme.</p>}
                    </details>
                  );
                })}
              </div>
            )}
            {section.items && page !== 'aux-syllabus-curriculum' && (
              <ul className="mt-3 list-disc space-y-2 pl-5 text-[#5F465B] marker:text-[#956614]">
                {section.items.map(item => <li key={item}>{item}</li>)}
              </ul>
            )}
            {section.links && (
              <ul className="mt-4 flex flex-wrap gap-2">
                {section.links.map(link => (
                  <li key={link.href}>
                    <a href={link.href} className="inline-flex items-center gap-2 rounded-xl border border-[#E7D6C1] bg-[#FAF7F2] px-3 py-2 text-sm font-semibold text-[#632953] hover:border-[#C79628] hover:bg-[#F5EAF3] focus-visible:outline-[#956614] motion-safe:transition-colors">
                      {link.label} <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0" />
                    </a>
                  </li>
                ))}
              </ul>
            )}
            {section.table && (
              <div className="mt-4 overflow-x-auto rounded-xl border border-[#E7D6C1]">
                <table aria-label={section.title} className="w-full border-collapse text-left text-sm">
                  <thead className="bg-[#F5EAF3]">
                    <tr>{section.table.columns.map(column => <th key={column} scope="col" className="px-3 py-2">{column}</th>)}</tr>
                  </thead>
                  <tbody className="divide-y divide-[#E7D6C1]">
                    {section.table.rows.map(([name, ...cells]) => (
                      <tr key={name}>
                        <th scope="row" className="px-3 py-2 align-top font-semibold">{name}</th>
                        {cells.map((cell, cellIndex) => <td key={cellIndex} className="px-3 py-2 align-top text-[#5F465B]">{cell}</td>)}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        ))}
      </div>

      {photo && (
        <figure id="aux-photo" tabIndex={-1} className="mt-7 grid scroll-mt-36 overflow-hidden rounded-3xl border border-[#E7D6C1] bg-white shadow-sm md:grid-cols-[1fr_2fr]">
          <figcaption className="flex flex-col items-start justify-center gap-4 bg-[#28052B] p-6 text-white sm:p-8">
            <span className={heading}>{photo.label}</span>
            <a href={photo.src} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-[#F3CF7A] hover:bg-white/20">
              <ZoomIn aria-hidden="true" className="h-4 w-4" /> View full image <span className="sr-only">(opens in a new tab)</span>
            </a>
          </figcaption>
          <div className="flex items-center justify-center bg-[#F5EBEF] p-3 sm:p-5">
            <img src={photo.src} alt={photo.label} loading="lazy" className="max-h-80 max-w-full rounded-xl object-contain" />
          </div>
        </figure>
      )}

      {page === 'aux-computer-center' && (
        <details id="aux-inventory" tabIndex={-1} className={block + ' mt-6 scroll-mt-36'}>
          <summary className="cursor-pointer font-semibold">Published desktop inventory</summary>
          <table className="mt-4 w-full border-collapse text-left text-sm">
            <thead><tr className="border-b border-[#E7D6C1]"><th scope="col" className="py-2">Computer</th><th scope="col" className="py-2 text-right">Quantity</th></tr></thead>
            <tbody>
              {sourceData.computerInventory.map(([model, count]) => (
                <tr key={model} className="border-b border-[#E7D6C1]/60"><td className="py-2 pr-3">{model}</td><td className="py-2 text-right tabular-nums">{count}</td></tr>
              ))}
            </tbody>
          </table>
        </details>
      )}

      {[
        { id: 'aux-team', title: teamTitle, members: team },
        { id: 'aux-project-team', title: 'Project Office Team', members: projectTeam },
      ].map(({ id, title, members }) => members && (
        <section key={id} id={id} tabIndex={-1} className="mt-10 scroll-mt-36">
          <h2 className={heading}>{title}</h2>
          <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {members.map(member => (
              <li key={member.name} className="rounded-2xl border border-[#E7D6C1] bg-white p-4 shadow-sm hover:border-[#C79628] hover:shadow-card-hover motion-safe:transition motion-safe:hover:-translate-y-0.5 sm:p-5">
                <div className="flex items-start gap-4">
                  {member.image && <img src={member.image} alt="" loading="lazy" className="h-20 w-20 shrink-0 rounded-xl border border-[#E7D6C1] bg-[#F5EAF3] object-contain sm:h-24 sm:w-24" onError={event => { event.currentTarget.hidden = true; }} />}
                  <div>
                    <h3 className="font-bold">{member.name}</h3>
                    <p className="mt-1 text-sm text-[#5F465B]">{member.role}</p>
                    {member.href && <a href={member.href} className={sourceLink + ' mt-3 text-sm'} aria-label={'View profile for ' + member.name}>View profile</a>}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </section>
      ))}

      {[
        { id: 'aux-sports-teams', title: 'Sports teams', photos: gallery },
        { id: 'aux-achievements', title: 'Achievements', photos: achievements },
      ].map(({ id, title, photos }) => photos && (
        <section key={id} id={id} tabIndex={-1} className="mt-10 scroll-mt-36 rounded-3xl border border-[#E7D6C1] bg-[#F3E8F0] p-4 sm:p-6">
          <h2 className={heading}>{title}</h2>
          <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {photos.map(item => (
              <li key={item.href}>
                <a href={item.href} target="_blank" rel="noreferrer" className="group block h-full overflow-hidden rounded-2xl border border-[#E7D6C1] bg-white shadow-sm hover:border-[#C79628] hover:shadow-card-hover focus-visible:outline-[#956614] motion-safe:transition motion-safe:hover:-translate-y-0.5">
                  <div className="relative overflow-hidden border-b border-[#E7D6C1] bg-[#FAF7F2]">
                    <img src={item.image} alt="" loading="lazy" className="aspect-[4/3] w-full object-contain p-2 motion-safe:transition-transform motion-safe:group-hover:scale-[1.02]" />
                    <span className="absolute right-3 top-3 rounded-full border border-[#E7D6C1] bg-white p-2 text-[#632953] shadow-sm"><ZoomIn aria-hidden="true" className="h-4 w-4" /></span>
                  </div>
                  <span className="block px-4 py-3 font-semibold">{item.label}<span className="sr-only"> (opens full image in a new tab)</span></span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      ))}

      <a href={source} className={sourceLink + ' mt-8'}>View original college page <ExternalLink aria-hidden="true" className="h-4 w-4" /></a>
    </>
  );
}
