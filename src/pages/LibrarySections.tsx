import { BookOpen, Clock, ExternalLink } from 'lucide-react';
import { libraryLinkGroups, libraryRules, libraryServices, libraryTeam } from '../data/centralLibraryData';

const assetRoot = '/assets/central-library/';
const panel = 'rounded-2xl border border-[#E7D6C1] bg-white p-5 sm:p-6';
const heading = "mb-4 font-['Playfair_Display',serif] text-3xl font-bold";
const linkStyle = 'font-medium text-[#632953] underline decoration-[#C79628] underline-offset-4 hover:text-[#28052B]';

const sectionLinks = [
  ['library-services', 'Services'],
  ['library-digital', 'Digital Library'],
  ['library-resources', 'Resources'],
  ['library-guidelines', 'General Guidelines'],
  ['library-team', 'Team'],
];

const resources = [
  { title: 'JEC-LMS', image: 'libraryResorces1.PNG', description: 'Search for books and manage circulation through the library management system.', href: 'https://jeccac.in/library/public' },
  { title: 'DSpace', image: 'libraryResorces2.png', description: 'Find previous question papers and scholarly literature in the college repository.', href: 'http://202.88.225.92/xmlui' },
  { title: 'DELNET', image: 'libraryResorces4.jpg', description: 'Browse the union catalogue and request interlibrary loans or document delivery.', href: 'http://164.100.247.26/' },
];

export function LibrarySections() {
  return (
    <div className="mt-6 space-y-12 text-sm leading-relaxed">
      <nav aria-label="Library sections" className="flex flex-wrap items-center gap-2 rounded-2xl border border-[#E7D6C1] bg-white p-3 shadow-sm">
        <span className="px-2 text-xs font-bold text-[#632953]">On this page</span>
        {sectionLinks.map(([id, label]) => (
          <button key={id} type="button" onClick={() => {
            const section = document.getElementById(id);
            section?.focus({ preventScroll: true });
            section?.scrollIntoView();
          }} className="rounded-full border border-[#E7D6C1] bg-[#FAF7F2] px-4 py-2 font-semibold motion-safe:transition-colors hover:bg-[#F3E7F3] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#956614]">
            {label}
          </button>
        ))}
      </nav>

      <figure className="mx-auto w-full max-w-[484px] overflow-hidden rounded-2xl border border-[#E7D6C1] bg-white shadow-sm motion-safe:animate-fade-in">
        <img
          src={assetRoot + 'central_library_img.png'}
          alt="Jyothi Engineering College Central Library"
          width={484}
          height={139}
          className="h-auto w-full"
        />
      </figure>

      <section id="library-services" tabIndex={-1} className="scroll-mt-36">
        <h2 className={heading}>Library services</h2>
        <div className="grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
          <div className={panel}>
            <h3 className="mb-3 text-lg font-bold">Major services</h3>
            <ul className="grid gap-2 sm:grid-cols-2">
              {libraryServices.map(service => <li key={service} className="flex items-start gap-3 rounded-xl bg-[#FAF7F2] px-3 py-2.5">
                <BookOpen aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#956614]" />
                {service}
              </li>)}
            </ul>
          </div>
          <div className="rounded-2xl border border-[#E7D6C1] bg-[#F6EAF4] p-5 sm:p-6">
            <h3 className="mb-3 flex items-center gap-2 text-lg font-bold">
              <Clock aria-hidden="true" className="h-5 w-5 text-[#956614]" /> Visit and contact
            </h3>
            <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2">
              <dt className="font-semibold">Location</dt><dd>Administrative block, 1,028.91 m&sup2;</dd>
              <dt className="font-semibold">Opening hours</dt><dd>8 a.m.–5 p.m. on college working days</dd>
              <dt className="font-semibold">Book issue</dt><dd>8:45 a.m.–4 p.m., outside class hours</dd>
              <dt className="font-semibold">Chief Librarian</dt><dd><a className={linkStyle} href="https://www.jecc.ac.in/staffs/JEC026">Dr. Adarsh N. Gokul</a></dd>
              <dt className="font-semibold">Office</dt><dd><a className={linkStyle} href="tel:+914884259000">04884 259000</a>, ext. 204</dd>
              <dt className="font-semibold">Mobile</dt><dd><a className={linkStyle} href="tel:+919447992652">94479 92652</a></dd>
              <dt className="font-semibold">Email</dt><dd className="break-all"><a className={linkStyle} href="mailto:librarian@jecc.ac.in">librarian@jecc.ac.in</a></dd>
            </dl>
          </div>
        </div>
        <article className="mt-5 rounded-2xl border border-[#E7D6C1] bg-[#28052B] p-6 text-white">
          <h3 className="mb-3 font-['Playfair_Display',serif] text-2xl font-bold text-[#F3CF7A]">Open Library</h3>
          <p className="text-[#F1DFEC]">The outdoor library at the centre of campus offers a place to read and study. Students and faculty can use campus Wi-Fi to access the Digital Library, e-journals, e-books, and NPTEL videos.</p>
        </article>
      </section>

      <section id="library-digital" tabIndex={-1} className="scroll-mt-36">
        <h2 className={heading}>Digital Library</h2>
        <div className="grid gap-4 rounded-3xl border border-[#E7D6C1] bg-[#F2E7F1] p-3 sm:grid-cols-2 sm:p-5">
          <div className={panel}>
            <h3 className="mb-2 text-lg font-bold">Digital collections</h3>
            <p>Access 2,067 CD-ROMs and electronic journals in the Digital Library, which has 15 internet-connected computers. The library provides IP-based access to Wiley e-books and IEEE ASPP Online Tier 3 journals.</p>
          </div>
          <div className={panel}>
            <h3 className="mb-2 text-lg font-bold">DELNET</h3>
            <p>Membership IM-1353 gives the college access to union catalogues, interlibrary loans, and document delivery. The book catalogue includes 47,301,890 bibliographic records. Members can request interlibrary loans online.</p>
          </div>
          <div className={panel}>
            <h3 className="mb-2 text-lg font-bold">NPTEL and national resources</h3>
            <p>The library offers 123 NPTEL web courses and 291 video courses developed through IIT Madras. It also participates in the National Digital Library of India and e-ShodhSindhu. Explore additional engineering resources through <a className={linkStyle} href="https://k-hub.in/">K-Hub</a>.</p>
          </div>
          <div className={panel}>
            <h3 className="mb-2 text-lg font-bold">JEC Digital Repository</h3>
            <p>The DSpace repository preserves scholarly and professional literature. <a className={linkStyle} href="http://202.88.225.92/xmlui">Open the repository</a> or use the <a className={linkStyle} href="http://117.238.249.243:4000/home">alternate repository link</a>.</p>
          </div>
        </div>
      </section>

      <section id="library-resources" tabIndex={-1} className="scroll-mt-36">
        <h2 className={heading}>Resources</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {resources.map(resource => (
            <article key={resource.title} className={panel}>
              <img src={assetRoot + resource.image} alt="" loading="lazy" className="mb-4 h-24 w-full object-contain" />
              <h3 className="text-lg font-bold"><a className={linkStyle} href={resource.href}>{resource.title}</a></h3>
              <p className="mt-2">{resource.description}</p>
              {resource.title === 'JEC-LMS' && <a className={`mt-2 inline-block ${linkStyle}`} href="https://library.jeccac.in/public/sign-in">Library sign-in</a>}
            </article>
          ))}
        </div>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {Object.entries(libraryLinkGroups).map(([label, links]) => (
            <div key={label} className={panel}>
              <h3 className="mb-3 text-lg font-bold">{label}</h3>
              <ul className="divide-y divide-[#E7D6C1]">
                {links.map(({ href, label }) => (
                  <li key={label} className="py-2">
                    <a href={href} className={`flex items-start justify-between gap-3 rounded-lg px-2 py-1 hover:bg-[#FAF7F2] ${linkStyle}`}>
                      {label}<ExternalLink aria-hidden="true" className="mt-1 h-3.5 w-3.5 shrink-0" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section id="library-guidelines" tabIndex={-1} className="scroll-mt-36">
        <h2 className={heading}>General Guidelines</h2>
        <div className={panel}>
          <ol className="list-decimal space-y-2 pl-5 marker:font-bold marker:text-[#956614]">
            {libraryRules.map(rule => <li key={rule} className="pl-1">{rule}</li>)}
          </ol>
        </div>
      </section>

      <section id="library-team" tabIndex={-1} className="scroll-mt-36">
        <h2 className={heading}>Library team</h2>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {libraryTeam.map(member => (
            <li key={member.name} className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E7D6C1] bg-white shadow-sm hover:border-[#C79628] focus-within:border-[#C79628] motion-safe:transition motion-safe:duration-200 motion-safe:hover:-translate-y-1 motion-safe:hover:shadow-md">
              <div className="flex justify-center bg-gradient-to-br from-[#28052B] to-[#572359] p-5">
                <div className="w-36 max-w-full overflow-hidden rounded-xl border border-[#F3CF7A]/50 bg-[#FAF7F2]">
                  <img src={assetRoot + member.image} alt="" width={250} height={274} loading="lazy" className="block h-auto w-full motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.03]" />
                </div>
              </div>
              <div className="flex flex-1 flex-col items-start border-t border-[#E7D6C1] p-5">
                <h3 className="font-['Playfair_Display',serif] text-xl font-bold">{member.name}</h3>
                <p className="mt-1 mb-4 flex-1 text-[#5F465B]">{member.role}</p>
                <a href={member.profile} className="inline-flex items-center gap-2 rounded-full bg-[#F5EAF3] px-3 py-1.5 font-semibold motion-safe:transition-colors hover:bg-[#EAD6E7] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#956614]" aria-label={`View profile for ${member.name}`}>
                  View profile <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
                </a>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
