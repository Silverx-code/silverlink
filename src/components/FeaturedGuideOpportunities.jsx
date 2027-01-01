import Link from 'next/link';
import { mcuSiwesFeaturedOpportunities } from '../data/mcuSiwesGuide2027';

export default function FeaturedGuideOpportunities() {
  return (
    <section className="relative bg-page py-14 transition-colors duration-300 dark:bg-slate-950 sm:py-18">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">From the 2027 MCU guide</p>
            <h2 className="mt-2 font-heading text-2xl font-bold text-ink dark:text-slate-50 sm:text-3xl">SIWES opportunities to check</h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-silver-dark dark:text-slate-400">Start with currently accepting applications, then confirm dates and capacity with each employer.</p>
          </div>
          <Link href="/resources/mcu-siwes-guide-2027" className="text-sm font-medium text-primary hover:underline dark:text-blue-300 dark:hover:text-blue-200">View the full guide →</Link>
        </div>

        <div className="mt-6 grid gap-4 lg:grid-cols-3">
          {mcuSiwesFeaturedOpportunities.map((item) => {
            const accepting = item.status.startsWith('Open') || item.status.startsWith('Accepting');
            return (
              <article key={item.name} className="card flex h-full flex-col gap-3 dark:border-slate-700 dark:bg-slate-900">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="font-heading text-lg font-semibold text-ink dark:text-slate-100">{item.name}</h3>
                    <p className="mt-1 text-sm text-silver-dark dark:text-slate-400">{item.location}</p>
                  </div>
                  <span className={accepting ? 'badge-accepting' : 'badge-pending'}>{item.status}</span>
                </div>
                <p className="text-sm font-medium text-ink/80 dark:text-slate-300">{item.areas}</p>
                <p className="flex-1 text-sm leading-relaxed text-silver-dark dark:text-slate-400">{item.note}</p>
                <a href={item.href} target="_blank" rel="noopener noreferrer" className="font-medium text-primary underline decoration-primary/30 underline-offset-4 hover:decoration-primary dark:text-blue-300 dark:decoration-blue-300/40 dark:hover:text-blue-200">{item.action} ↗</a>
              </article>
            );
          })}
        </div>

        <p className="mt-4 text-xs leading-relaxed text-silver-dark dark:text-slate-300">Guide last reviewed 31 December 2026. Status can change. Confirm each opportunity on the employer’s official page before applying. Silver Link does not guarantee a placement.</p>
      </div>
    </section>
  );
}
