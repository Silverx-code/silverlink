import Link from 'next/link';
import { mcuSiwesFeaturedOpportunities as currentOpenings } from '../../../src/data/mcuSiwesGuide2027';

export const metadata = {
  title: 'McPherson University SIWES Placement Guide 2027',
  description: 'A practical SIWES placement guide for McPherson University students, with current application links, employer leads, preparation steps and safety checks.',
};

const applicationRoutes = [
  ['Intercom Switch Investment', 'Electrical engineering, automation and maintenance; SIWES opportunities may be available. Confirm capacity and dates.', 'https://www.intercomswitch.ng/careers'],
  ['Nigerian Institute of Medical Research (NIMR)', 'The NIMR FAQ says undergraduate IT/SIWES applications should be made directly to the Director-General. This is a programme route, not a confirmed slot.', 'https://nimr.gov.ng/frequently-asked-questions/'],
  ['Shell Nigeria', 'Official SIWES programme information and application link. Review the current form and eligibility before applying; a programme page does not guarantee an open slot.', 'https://www.shell.com.ng/careers/students-and-graduates/student-industrial-training-and-internship-program.html'],
  ['Seplat Energy', 'Check the current opportunities page for a suitable student placement; no specific SIWES slot is confirmed here.', 'https://www.seplatenergy.com/careers/current-opportunities/'],
  ['Babban Gona', 'Check the official careers page and linked openings; confirm that a role accepts SIWES students.', 'https://babbangona.com/careers/'],
  ['KPMG Nigeria', 'The official page describes undergraduate internship criteria and timing. Check the page for current notices; this is not confirmation of a current vacancy.', 'https://apps.ng.kpmg.com/careers/team.html'],
  ['Access Bank', 'Check the official internship page for current opportunities and requirements.', 'https://careers.accessbankplc.com/careers/internships'],
];

const employerLeads = [
  ['Soft-Web Digital', 'Sangotedo; software, design and testing. Earlier SIWES advert is no longer listed.', 'https://softwebdigital.com/careers'],
  ['UnifiedTrust Network', 'Lagos site to confirm; IT support and software. Ask about the January six-month intake.', 'https://www.unifiedtrustnet.com/work-with-us.html', 'info@unifiedtrustnet.com'],
  ['Simplex Business Solutions', 'Ilupeju; software and enterprise IT. Past host; ask whether a current intake is available.', 'https://simplexsystem.com/contact-us/', 'info@simplexsystem.com'],
  ['Casper Technologies', 'Ikeja; networking and infrastructure. Past host; confirm current capacity.', 'https://caspertechng.com/contact/', 'info@caspertechng.com'],
  ['MYD Telecommunications', 'Onikan; telecoms and infrastructure. Confirm current intake.', 'https://mydtelecoms.com/contact.html', 'info@mydtelecoms.com'],
  ['Interswitch', 'Victoria Island; payments, software and data. Check careers for current roles.', 'https://interswitchgroup.com/company/careers'],
  ['NIBSS', 'Victoria Island; fintech, IT and operations. General CV portal; confirm SIWES availability.', 'https://nibss-plc.com.ng/careers/submit-cv/'],
  ['Parkway', 'Yaba; fintech, finance and administration. Past host; verify the university directory and contact before sending a CV.', 'https://units.yabatech.edu.ng/index.php?unitid=916', 'info@parkway.ng'],
  ['Eko Electricity Distribution Company (EKEDC)', 'Marina; electrical engineering and distribution. Past host; confirm current intake.', 'https://ekedp.com/careers'],
  ['Nigerian Ports Authority', 'Marina / Apapa; ports, logistics and engineering. Past host; confirm course eligibility and intake.', 'https://nigerianports.gov.ng/contact-us/'],
  ['Julius Berger', 'Lagos site to confirm; civil, construction and mechanical engineering. Past host.', 'https://www.julius-berger.com/contact'],
  ['Flour Mills of Nigeria', 'Apapa; food science, engineering and manufacturing. Ask about SIWES intake.', 'https://www.fmnplc.com/contact/'],
  ['Nigerian Breweries', 'Iganmu; food science, quality assurance, engineering and logistics. Ask about intake.', 'https://www.nbplc.com/nb-contact-hub/'],
  ['NETCO', 'Victoria Island; engineering, procurement and construction. Confirm current student opportunities.', 'https://netco.nnpcgroup.com/contact?text=2026'],
  ['FOAB Partnership', 'Yaba; quantity surveying and construction costs. Past host; contact the organisation to confirm.', 'https://www.fo-ab.com/'],
  ['NAFDAC', 'Isolo; food/drug analysis, chemistry and microbiology. Past host; ask about lab placement eligibility.', 'https://nafdac.gov.ng/about-nafdac/contact-nafdac/locate-nafdac-regional-offices/'],
  ['Swiss Biostadt', 'Mushin; agriculture, industrial science and quality assurance. Confirm current capacity.', 'https://biostadtgroup.com/contact-us/'],
  ['Federal Medical Centre, Ebute-Metta', 'Laboratory and non-clinical units. Past host; confirm course eligibility and current capacity.', 'https://fmceb.org/contact-us/'],
];

const closedOrUnconfirmed = [
  ['Oxgital', 'Lekki; the earlier SIWES application form is closed.', 'https://oxgital.com/careers/siwes/'],
  ['Chevron', 'The January cycle listed in the source guide closed on 1 December 2026. Check for a new posting.', 'https://careers.chevron.com/'],
  ['Egbin Power', 'Ikorodu; no current listing is confirmed in this guide.', 'https://egbin-power.com/careers/'],
  ['PZ Cussons', 'Ilupeju; the HR SIWES cycle listed in the source guide closed on 18 December 2026.', 'https://www.pzcussons.com/careers/'],
  ['Aradel', 'The 2027 form listed in the source guide is closed. Watch for a later cycle.', 'https://careers.aradel.com/content/2027-Internship-Program/?locale=en_GB'],
  ['Binal Technologies', 'Lagos; previous IT placement information is from 2025.', 'https://support.binaltechnologies.com/recruitment/recruitment_portal'],
  ['Neobot Tech', 'Ibadan; listed as currently at capacity in the source guide.', 'https://neobottech.org/siwes-nysc'],
];

const feeBasedOptions = [
  ['HiiT PLC', 'IT training; confirm the current fee, training arrangement and whether McPherson University approves it for SIWES.', 'https://www.hiitplc.com/siwesplus/'],
  ['Abbadh Labs', 'Abeokuta, Ogun; software, data, AI and research. The source guide lists a â‚¦10,000 one-time fee after acceptance. Confirm the current amount and MCU approval in writing before committing.', 'https://www.abbadhlabs.com/internship'],
];

function ExternalLink({ href, children }) {
  return <a href={href} target="_blank" rel="noopener noreferrer" className="font-medium text-primary underline decoration-primary/30 underline-offset-4 hover:decoration-primary">{children}</a>;
}
function ListingCard({ item }) {
  return (
    <article className="card flex h-full flex-col gap-3">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="font-heading text-lg font-semibold text-ink dark:text-slate-100">{item.name}</h3>
          <p className="mt-1 text-sm text-silver-dark dark:text-slate-400">{item.location}</p>
        </div>
        <span className={item.status.startsWith('Open') || item.status.startsWith('Accepting') ? 'badge-accepting' : 'badge-pending'}>{item.status}</span>
      </div>
      <p className="text-sm font-medium text-ink/80 dark:text-slate-300">{item.areas}</p>
      <p className="flex-1 text-sm leading-relaxed text-silver-dark dark:text-slate-400">{item.note}</p>
      <ExternalLink href={item.href}>{item.action} â†—</ExternalLink>
    </article>
  );
}

function LeadList({ items }) {
  return (
    <div className="mt-4 divide-y divide-silver/20 dark:divide-slate-800">
      {items.map(([name, description, href, email]) => (
        <article key={name} className="py-4 first:pt-0 last:pb-0">
          <h3 className="font-heading font-semibold text-ink dark:text-slate-100">{name}</h3>
          <p className="mt-1 text-sm leading-relaxed text-silver-dark dark:text-slate-400">{description}</p>
          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-2 text-sm">
            <ExternalLink href={href}>Official site / contact â†—</ExternalLink>
            {email && <a className="font-medium text-primary underline decoration-primary/30 underline-offset-4" href={`mailto:${email}`}>{email}</a>}
          </div>
        </article>
      ))}
    </div>
  );
}

export default function McuSiwesGuide2027() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <header className="max-w-3xl">
        <p className="eyebrow">Student resource Â· McPherson University</p>
        <h1 className="mt-3 font-heading text-3xl font-bold leading-tight text-ink dark:text-slate-50 sm:text-4xl">SIWES Placement Guide 2027</h1>
        <p className="mt-3 text-lg text-silver-dark dark:text-slate-300">For McPherson University students</p>
        <p className="mt-4 text-sm text-silver-dark dark:text-slate-400">Source guide last reviewed 31 December 2026 (WAT). Recheck every deadline, capacity, location and requirement on the linked official page before applying.</p>
      </header>

      <aside className="card mt-7 border-primary/25 bg-primary/5 dark:bg-primary/10" aria-label="Important placement guidance">
        <p className="font-semibold text-ink dark:text-slate-100">Start with open applications, then contact suitable employers in your course area.</p>
        <p className="mt-2 text-sm leading-relaxed text-silver-dark dark:text-slate-300">A listing is a lead, not a placement offer. Dates, capacity and pay are not guaranteed. Confirm the placement with the MCU SIWES coordinator before accepting.</p>
      </aside>

      <section className="mt-10" aria-labelledby="openings-heading">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="eyebrow">Check these first</p>
            <h2 id="openings-heading" className="mt-2 font-heading text-2xl font-bold text-ink dark:text-slate-100">Applications and capacity checks</h2>
          </div>
          <span className="text-xs text-silver-dark dark:text-slate-400">Official pages checked 1 Jan 2027</span>
        </div>
        <div className="mt-5 grid gap-4 lg:grid-cols-3">{currentOpenings.map((item) => <ListingCard key={item.name} item={item} />)}</div>
      </section>

      <section className="mt-12 grid gap-6 lg:grid-cols-[1fr_1.1fr]">
        <article className="card">
          <p className="eyebrow">Prepare before applying</p>
          <h2 className="mt-2 font-heading text-xl font-bold text-ink dark:text-slate-100">Your application checklist</h2>
          <ol className="mt-4 list-inside list-decimal space-y-3 text-sm leading-relaxed text-silver-dark dark:text-slate-400">
            <li>Get your SIWES dates and signed introduction letter from the MCU SIWES coordinator.</li>
            <li>Prepare a one-page CV as a PDF, your letter, available dates and a relevant work sample if you have one.</li>
            <li>Apply to several suitable hosts. Use official forms first; ask HR about SIWES before emailing attachments.</li>
            <li>Track each application and follow up once after five working days.</li>
            <li>Before accepting, confirm location, duration, supervisor, signed acceptance letter, logbook support and any stipend or costs.</li>
          </ol>
          <div className="mt-5 rounded-xl bg-silver-light/70 p-4 text-sm leading-relaxed text-ink dark:bg-slate-800 dark:text-slate-200">
            <strong>ITF placement portal:</strong> Search employer requests and submit a placement request through the <ExternalLink href="https://siwes.itf.gov.ng/Identity/LandingPage/home">official ITF SIWES portal</ExternalLink>.
          </div>
        </article>

        <article className="card border-warning/30">
          <p className="eyebrow">Stay safe</p>
          <h2 className="mt-2 font-heading text-xl font-bold text-ink dark:text-slate-100">Protect your information and money</h2>
          <ul className="mt-4 list-inside list-disc space-y-3 text-sm leading-relaxed text-silver-dark dark:text-slate-400">
            <li>Never pay a recruiter or an individual promising a guaranteed placement.</li>
            <li>Do not share passwords, NIN, bank details or identity scans with unsolicited contacts.</li>
            <li>Check that the website and form belong to the employer before uploading documents.</li>
            <li>Ask MCU for written approval before accepting a paid training placement. Confirm every fee and what supervision and logbook support are included.</li>
            <li>Confirm the employerâ€™s address and appointment before visiting in person.</li>
          </ul>
        </article>
      </section>

      <section className="mt-12" aria-labelledby="routes-heading">
        <p className="eyebrow">Programme and careers pages</p>
        <h2 id="routes-heading" className="mt-2 font-heading text-2xl font-bold text-ink dark:text-slate-100">Official routes to check</h2>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-silver-dark dark:text-slate-400">These organisations publish a programme, careers page or contact route that may help you enquire. A programme page does not mean a specific SIWES vacancy is open.</p>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {applicationRoutes.map(([name, note, href]) => <article key={name} className="card"><h3 className="font-heading font-semibold text-ink dark:text-slate-100">{name}</h3><p className="mt-2 text-sm leading-relaxed text-silver-dark dark:text-slate-400">{note}</p><div className="mt-3"><ExternalLink href={href}>Check official page â†—</ExternalLink></div></article>)}
        </div>
      </section>

      <section className="mt-12 card" aria-labelledby="leads-heading">
        <p className="eyebrow">Lagos and nearby</p>
        <h2 id="leads-heading" className="mt-2 font-heading text-2xl font-bold text-ink dark:text-slate-100">Employer leads to contact</h2>
        <p className="mt-2 text-sm leading-relaxed text-silver-dark dark:text-slate-400">Past placements and careers pages are leads only. Ask for the HR or industrial training contact and current dates; confirm each organisationâ€™s address before visiting.</p>
        <LeadList items={employerLeads} />
      </section>

      <section className="mt-12">
        <p className="eyebrow">Not currently confirmed</p>
        <h2 className="mt-2 font-heading text-2xl font-bold text-ink dark:text-slate-100">Closed or unconfirmed cycles</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {closedOrUnconfirmed.map(([name, note, href]) => <article key={name} className="card"><h3 className="font-heading font-semibold text-ink dark:text-slate-100">{name}</h3><p className="mt-2 text-sm leading-relaxed text-silver-dark dark:text-slate-400">{note}</p><div className="mt-3"><ExternalLink href={href}>Watch official page â†—</ExternalLink></div></article>)}
        </div>
      </section>

      <section className="mt-12 card border-warning/30" aria-labelledby="paid-heading">
        <p className="eyebrow">Ask MCU before committing</p>
        <h2 id="paid-heading" className="mt-2 font-heading text-2xl font-bold text-ink dark:text-slate-100">Paid training options</h2>
        <p className="mt-2 text-sm leading-relaxed text-silver-dark dark:text-slate-400">Employer placements should be considered first. Only consider paid training if MCU approves it in writing. Confirm total costs, supervision and logbook support directly.</p>
        <LeadList items={feeBasedOptions} />
      </section>

      <section className="mt-12 grid gap-6 lg:grid-cols-2">
        <article className="card">
          <p className="eyebrow">Copy and personalise</p>
          <h2 className="mt-2 font-heading text-xl font-bold text-ink dark:text-slate-100">Email enquiry template</h2>
          <div className="mt-4 rounded-xl bg-silver-light/60 p-4 text-sm leading-relaxed text-silver-dark dark:bg-slate-800 dark:text-slate-300">
            <p><strong className="text-ink dark:text-slate-100">Subject:</strong> SIWES placement enquiry â€” [Course] â€” [Start month to end month]</p>
            <p className="mt-3">Dear HR Team,</p>
            <p className="mt-2">My name is [Name], a [Level] [Course] student at McPherson University. I am seeking a [Duration] SIWES placement in [Department/Skill Area] from [Start Date] to [End Date]. Do you accept students for these dates, and where should I submit my CV and school introduction letter?</p>
            <p className="mt-2">Thank you,<br />[Name]<br />[Phone number]</p>
          </div>
        </article>
        <article className="card">
          <p className="eyebrow">More places to search</p>
          <h2 className="mt-2 font-heading text-xl font-bold text-ink dark:text-slate-100">Additional directories</h2>
          <p className="mt-3 text-sm leading-relaxed text-silver-dark dark:text-slate-400">Check with your MCU SIWES coordinator for approved local hosts. Directory entries can be old and do not establish a current opening.</p>
          <ul className="mt-4 space-y-3 text-sm">
            <li><ExternalLink href="https://units.yabatech.edu.ng/index.php?unitid=916">Yaba College of Technology placement directory â†—</ExternalLink></li>
            <li><ExternalLink href="https://siwes.unilorin.edu.ng/names-and-addresses-of-some-of-the-establishments-that-engaged-our-students-on-siwes-training/">University of Ilorin past placement directory â†—</ExternalLink></li>
          </ul>
        </article>
      </section>

      <footer className="mt-12 border-t border-silver/25 pt-6 text-sm leading-relaxed text-silver-dark dark:border-slate-800 dark:text-slate-400">
        <p>This is an independent student resource, not an official McPherson University or employer recruitment notice. Silver Link does not guarantee a placement, application outcome, stipend or vacancy. Always check the latest official employer information and MCU guidance.</p>
        <div className="mt-5 flex flex-wrap gap-3"><Link href="/companies" className="btn-primary">Browse Silver Link companies</Link><Link href="/how-it-works" className="btn-secondary">How Silver Link works</Link></div>
      </footer>
    </div>
  );
}
