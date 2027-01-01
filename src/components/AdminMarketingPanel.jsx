'use client';

import { useCallback, useEffect, useState } from 'react';
import { CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import {
  confirmMarketingCompany,
  createMarketingContact,
  getMarketingContacts,
  getMarketingOverview,
  getWebsiteTraffic,
  logMarketingActivity,
  runMarketingReport,
  updateMarketingContact,
} from '../api/admin';

const EMPTY_CONTACT = {
  organizationName: '', contactName: '', contactRole: '', email: '', source: '',
  campusSector: '', status: 'target', nextStep: '', nextStepAt: '', consentNote: '', doNotContact: false, owner: '', notes: '',
};

const STATUSES = ['target', 'contacted', 'replied', 'meeting', 'onboarded', 'not_interested', 'paused'];
const formatDate = (value) => value
  ? new Date(value).toLocaleDateString('en-NG', { timeZone: 'Africa/Lagos', day: 'numeric', month: 'short', year: 'numeric' })
  : 'Not recorded';

function draftFor(contact) {
  return {
    subject: `SIWES student applications for ${contact.organization_name}`,
    body: `Hello ${contact.contact_name || 'HR Team'},\n\nI’m reaching out from Silver Link, a platform helping Nigerian students find SIWES placements and helping host companies manage applications.\n\nWould ${contact.organization_name} be open to listing its SIWES intake${contact.campus_sector ? ` for ${contact.campus_sector}` : ''}? You can set the requirements and current application status. We can help set up the listing and share it with relevant students.\n\nWould a short introduction be useful?\n\nRegards,\n[Your name]\nSilver Link\n[Phone] | [Website]`,
  };
}

export default function AdminMarketingPanel() {
  const [overview, setOverview] = useState(null);
  const [contacts, setContacts] = useState([]);
  const [contactForm, setContactForm] = useState(EMPTY_CONTACT);
  const [activityForms, setActivityForms] = useState({});
  const [confirmationNotes, setConfirmationNotes] = useState({});
  const [showForm, setShowForm] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [trafficRange, setTrafficRange] = useState('7d');
  const [traffic, setTraffic] = useState(null);
  const [trafficLoading, setTrafficLoading] = useState(true);
  const [trafficError, setTrafficError] = useState('');

  const load = useCallback(async () => {
    setError('');
    try {
      const [overviewResult, contactsResult] = await Promise.all([getMarketingOverview(), getMarketingContacts()]);
      setOverview(overviewResult.data);
      setContacts(contactsResult.data || []);
    } catch (err) {
      setError(err.response?.data?.message || 'Could not load marketing operations. Apply database migration 009 and try again.');
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  useEffect(() => {
    let cancelled = false;
    setTrafficLoading(true);
    setTrafficError('');
    getWebsiteTraffic(trafficRange)
      .then((response) => { if (!cancelled) setTraffic(response.data); })
      .catch((err) => { if (!cancelled) setTrafficError(err.response?.data?.message || 'Could not load website traffic. Apply migration 010 and try again.'); })
      .finally(() => { if (!cancelled) setTrafficLoading(false); });
    return () => { cancelled = true; };
  }, [trafficRange]);

  const flash = (text) => {
    setMessage(text);
    window.setTimeout(() => setMessage(''), 3500);
  };

  const addContact = async (event) => {
    event.preventDefault();
    setBusy(true);
    try {
      await createMarketingContact({ ...contactForm, nextStepAt: contactForm.nextStepAt || null });
      setContactForm(EMPTY_CONTACT);
      setShowForm(false);
      flash('CRM contact added');
      await load();
    } catch (err) {
      setError(err.response?.data?.message || 'Could not add contact');
    } finally {
      setBusy(false);
    }
  };

  const saveStatus = async (contact, status) => {
    try {
      await updateMarketingContact(contact.id, { status });
      flash('Contact status updated');
      await load();
    } catch (err) {
      setError(err.response?.data?.message || 'Could not update contact');
    }
  };

  const logActivity = async (contact) => {
    const form = activityForms[contact.id] || {};
    if (!form.notes?.trim()) {
      setError('Add a note before logging this touch');
      return;
    }
    try {
      await logMarketingActivity(contact.id, {
        channel: form.channel || 'email',
        activityType: form.activityType || 'note',
        notes: form.notes,
        status: form.status || undefined,
        nextStep: form.nextStep || null,
        nextStepAt: form.nextStepAt || null,
      });
      setActivityForms((current) => ({ ...current, [contact.id]: {} }));
      flash('Touch logged and next step saved');
      await load();
    } catch (err) {
      setError(err.response?.data?.message || 'Could not log activity');
    }
  };

  const confirmListing = async (company) => {
    const note = confirmationNotes[company.id]?.trim();
    if (!note) {
      setError(`Add how you reviewed ${company.name} before recording it`);
      return;
    }
    try {
      await confirmMarketingCompany(company.id, note);
      setConfirmationNotes((current) => ({ ...current, [company.id]: '' }));
      flash(`${company.name} review date recorded`);
      await load();
    } catch (err) {
      setError(err.response?.data?.message || 'Could not record listing review');
    }
  };

  const generateReport = async () => {
    setBusy(true);
    try {
      const result = await runMarketingReport();
      flash(`Report saved for ${formatDate(result.data.report_date)}`);
      await load();
    } catch (err) {
      setError(err.response?.data?.message || 'Could not generate report');
    } finally {
      setBusy(false);
    }
  };

  if (!overview && !error) return <section className="card mb-10" aria-live="polite">Loading marketing operations…</section>;

  return (
    <section className="mb-10 space-y-5" aria-labelledby="marketing-ops-heading">
      <div className="card">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="eyebrow">Growth workflow</p>
            <h2 id="marketing-ops-heading" className="mt-2 font-heading text-xl font-bold text-ink dark:text-slate-100">Marketing operations</h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-silver-dark dark:text-slate-400">Track employer outreach, listing freshness and weekly activity. Email drafts open in your mail app; this panel does not send email.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={generateReport} disabled={busy} className="btn-secondary text-sm">Generate weekly report</button>
            <button type="button" onClick={() => setShowForm((value) => !value)} className="btn-primary text-sm">{showForm ? 'Close form' : 'Add CRM contact'}</button>
          </div>
        </div>
        {message && <p className="mt-4 text-sm text-green-700 dark:text-green-400" role="status">{message}</p>}
        {error && <p className="mt-4 text-sm text-red-600" role="alert">{error}</p>}
      </div>

      {overview && (
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {[
            ['Student signups · 7 days', overview.summary.studentSignups],
            ['Companies added · 7 days', overview.summary.companiesAdded],
            ['Applications · 7 days', overview.summary.applicationsSubmitted],
            ['Student reviews · 7 days', overview.summary.studentReviews],
            ['Listings needing review', overview.summary.listingsNeedingConfirmation],
            ['Follow-ups due', overview.summary.followUpsDue],
            ['CRM contacts', overview.summary.crmContacts],
          ].map(([label, value]) => <div className="card text-center" key={label}><p className="font-heading text-2xl font-bold text-primary">{value}</p><p className="mt-1 text-xs text-silver-dark dark:text-slate-400">{label}</p></div>)}
        </div>
      )}

      {showForm && (
        <form onSubmit={addContact} className="card grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <h3 className="font-heading font-semibold text-ink dark:text-slate-100 sm:col-span-2 lg:col-span-3">New employer or campus contact</h3>
          <input className="input" required placeholder="Organization *" value={contactForm.organizationName} onChange={(e) => setContactForm({ ...contactForm, organizationName: e.target.value })} />
          <input className="input" placeholder="Contact name" value={contactForm.contactName} onChange={(e) => setContactForm({ ...contactForm, contactName: e.target.value })} />
          <input className="input" placeholder="Role" value={contactForm.contactRole} onChange={(e) => setContactForm({ ...contactForm, contactRole: e.target.value })} />
          <input className="input" type="email" placeholder="Email (optional)" value={contactForm.email} onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })} />
          <input className="input" placeholder="Source (referral, website…)" value={contactForm.source} onChange={(e) => setContactForm({ ...contactForm, source: e.target.value })} />
          <input className="input" placeholder="Campus / sector" value={contactForm.campusSector} onChange={(e) => setContactForm({ ...contactForm, campusSector: e.target.value })} />
          <select className="input" value={contactForm.status} onChange={(e) => setContactForm({ ...contactForm, status: e.target.value })}>{STATUSES.map((status) => <option key={status} value={status}>{status.replace('_', ' ')}</option>)}</select>
          <input className="input" placeholder="Next step" value={contactForm.nextStep} onChange={(e) => setContactForm({ ...contactForm, nextStep: e.target.value })} />
          <input className="input" type="date" aria-label="Next step date" value={contactForm.nextStepAt} onChange={(e) => setContactForm({ ...contactForm, nextStepAt: e.target.value })} />
          <input className="input" placeholder="Owner" value={contactForm.owner} onChange={(e) => setContactForm({ ...contactForm, owner: e.target.value })} />
          <input className="input" placeholder="Consent / opt-out note" value={contactForm.consentNote} onChange={(e) => setContactForm({ ...contactForm, consentNote: e.target.value })} />
          <label className="flex items-center gap-2 text-sm text-ink dark:text-slate-200"><input type="checkbox" checked={contactForm.doNotContact} onChange={(e) => setContactForm({ ...contactForm, doNotContact: e.target.checked })} /> Do not contact</label>
          <textarea className="input sm:col-span-2 lg:col-span-3" rows="2" placeholder="Internal notes" value={contactForm.notes} onChange={(e) => setContactForm({ ...contactForm, notes: e.target.value })} />
          <div className="sm:col-span-2 lg:col-span-3"><button disabled={busy} className="btn-primary text-sm">Save contact</button></div>
        </form>
      )}

      <div className="card space-y-4" aria-labelledby="website-traffic-heading">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h3 id="website-traffic-heading" className="font-heading font-semibold text-ink dark:text-slate-100">Website visits</h3>
            <p className="mt-1 text-xs text-silver-dark dark:text-slate-400">Visits are browser sessions with a 30-minute idle timeout. A visitor using multiple devices may count more than once.</p>
          </div>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Website traffic period">
            {[
              ['day', 'Today'], ['7d', '7 days'], ['30d', '30 days'], ['year', '1 year'],
            ].map(([value, label]) => (
              <button key={value} type="button" aria-pressed={trafficRange === value} onClick={() => setTrafficRange(value)} className={trafficRange === value ? 'btn-primary px-3 py-1.5 text-xs' : 'btn-secondary px-3 py-1.5 text-xs'}>
                {label}
              </button>
            ))}
          </div>
        </div>
        {trafficError && <p className="text-sm text-red-600 dark:text-red-300" role="alert">{trafficError}</p>}
        {traffic && (
          <div className="grid gap-3 sm:grid-cols-3">
            {[
              ['Unique visitors · all time', traffic.totals.unique_visitors],
              ['Visits · all time', traffic.totals.visits],
              ['Page views · all time', traffic.totals.page_views],
              ['Unique visitors · last 30 days', traffic.totals.visitors_last_30_days],
            ].map(([label, value]) => (
              <div key={label} className="rounded-xl border border-silver/20 bg-silver-light/20 p-3 dark:border-slate-700 dark:bg-slate-800/60">
                <p className="font-heading text-xl font-bold text-primary">{value}</p>
                <p className="mt-1 text-xs text-silver-dark dark:text-slate-300">{label}</p>
              </div>
            ))}
          </div>
        )}
        {trafficLoading ? <p className="text-sm text-silver-dark dark:text-slate-400">Loading traffic…</p> : traffic && (
          <div className="h-64 w-full" aria-label="Website page views and unique visitors by day">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={traffic.daily} margin={{ top: 8, right: 12, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.35} />
                <XAxis dataKey="date" interval={trafficRange === 'year' ? 29 : 0} tick={{ fontSize: 11, fill: '#94a3b8' }} tickFormatter={(value) => new Date(`${value}T12:00:00`).toLocaleDateString('en-NG', { month: 'short', day: trafficRange === 'year' ? undefined : 'numeric' })} />
                <YAxis allowDecimals={false} tick={{ fontSize: 11, fill: '#94a3b8' }} />
                <Tooltip labelFormatter={(value) => new Date(`${value}T12:00:00`).toLocaleDateString('en-NG', { dateStyle: 'medium' })} contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', color: '#f8fafc' }} />
                <Legend />
                <Line type="monotone" dataKey="visits" name="Visits (sessions)" stroke="#a78bfa" strokeWidth={2} dot={trafficRange === 'year' ? false : { r: 2 }} />
                <Line type="monotone" dataKey="page_views" name="Page views" stroke="#60a5fa" strokeWidth={2} dot={trafficRange === 'year' ? false : { r: 2 }} />
                <Line type="monotone" dataKey="unique_visitors" name="Unique visitors" stroke="#34d399" strokeWidth={2} dot={trafficRange === 'year' ? false : { r: 2 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>

      {overview?.staleListings?.length > 0 && (
        <div className="card">
          <h3 className="font-heading font-semibold text-ink dark:text-slate-100">Currently accepting listings to confirm</h3>
          <p className="mt-1 text-xs text-silver-dark dark:text-slate-400">Recording a review does not change the application status. Confirm directly with the employer first.</p>
          <div className="mt-3 space-y-3">
            {overview.staleListings.map((company) => (
              <div key={company.id} className="rounded-xl border border-silver/20 p-3 dark:border-slate-700">
                <div className="flex flex-wrap justify-between gap-2 text-sm"><strong>{company.name}</strong><span className="text-silver-dark dark:text-slate-400">Last reviewed: {formatDate(company.marketing_confirmed_at)}</span></div>
                <p className="mt-1 text-xs text-silver-dark dark:text-slate-400">{[company.city, company.state].filter(Boolean).join(', ') || 'Location not set'} · {company.website || 'Website not recorded'}</p>
                <div className="mt-2 flex flex-col gap-2 sm:flex-row"><input className="input" aria-label={`Review note for ${company.name}`} placeholder="How did you confirm this listing?" value={confirmationNotes[company.id] || ''} onChange={(e) => setConfirmationNotes({ ...confirmationNotes, [company.id]: e.target.value })} /><button type="button" className="btn-secondary shrink-0 text-sm" onClick={() => confirmListing(company)}>Record review</button></div>
              </div>
            ))}
          </div>
        </div>
      )}

      {overview?.followUpsDue?.length > 0 && (
        <div className="card">
          <h3 className="font-heading font-semibold text-ink dark:text-slate-100">Follow-ups due</h3>
          <ul className="mt-3 space-y-2 text-sm">{overview.followUpsDue.map((contact) => <li key={contact.id} className="flex flex-wrap justify-between gap-2 border-b border-silver/15 pb-2"><span><strong>{contact.organization_name}</strong> · {contact.next_step || 'Follow up'} · owner: {contact.owner || 'Unassigned'}</span><span className="text-silver-dark dark:text-slate-400">Due {formatDate(contact.next_step_at)}</span></li>)}</ul>
        </div>
      )}

      <div className="card">
        <h3 className="font-heading font-semibold text-ink dark:text-slate-100">Outreach CRM</h3>
        {contacts.length === 0 ? <p className="mt-2 text-sm text-silver-dark dark:text-slate-400">No contacts yet. Add a contact to start tracking outreach and follow-ups.</p> : (
          <div className="mt-3 space-y-4">
            {contacts.map((contact) => {
              const draft = draftFor(contact);
              const mailto = contact.email && !contact.do_not_contact ? `mailto:${encodeURIComponent(contact.email)}?subject=${encodeURIComponent(draft.subject)}&body=${encodeURIComponent(draft.body)}` : null;
              const activity = activityForms[contact.id] || {};
              return (
                <article key={contact.id} className="rounded-xl border border-silver/20 p-4 dark:border-slate-700">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div><h4 className="font-semibold text-ink dark:text-slate-100">{contact.organization_name}</h4><p className="text-sm text-silver-dark dark:text-slate-200">{[contact.contact_name, contact.contact_role, contact.email].filter(Boolean).join(' · ') || 'Contact details not added'}</p><p className="mt-1 text-xs text-silver-dark dark:text-slate-400">{contact.campus_sector || 'No sector'} · source: {contact.source || 'Not recorded'} · owner: {contact.owner || 'Unassigned'}</p></div>
                    <select aria-label={`Status for ${contact.organization_name}`} className="input max-w-44" value={contact.status} onChange={(e) => saveStatus(contact, e.target.value)}>{STATUSES.map((status) => <option key={status} value={status}>{status.replace('_', ' ')}</option>)}</select>
                  </div>
                  {contact.next_step && <p className="mt-2 text-sm"><strong>Next:</strong> {contact.next_step} {contact.next_step_at && <span className="text-silver-dark dark:text-slate-400">· {formatDate(contact.next_step_at)}</span>}</p>}
                  <p className="mt-1 text-xs text-silver-dark dark:text-slate-400">Last touch: {formatDate(contact.last_touch_at)} · consent / opt-out: {contact.consent_note || 'Not recorded'}</p>
                  <label className="mt-2 inline-flex items-center gap-2 text-xs text-ink dark:text-slate-200"><input type="checkbox" checked={contact.do_not_contact} onChange={(e) => updateMarketingContact(contact.id, { doNotContact: e.target.checked }).then(load).catch((err) => setError(err.response?.data?.message || 'Could not update opt-out state'))} /> Do not contact</label>
                  <div className="mt-3 flex flex-wrap gap-2">{mailto ? <a href={mailto} className="btn-secondary text-sm">Open email draft</a> : <span className="text-xs text-silver-dark dark:text-slate-400">{contact.do_not_contact ? 'Outreach disabled for this contact.' : 'Add an email address to create a draft.'}</span>}{contact.email && !contact.do_not_contact && <button type="button" className="btn-secondary text-sm" onClick={() => navigator.clipboard.writeText(`${draft.subject}\n\n${draft.body}`).then(() => flash('Draft copied'))}>Copy draft</button>}</div>
                  {contact.recent_activities?.length > 0 && <ul className="mt-3 space-y-1 border-t border-silver/15 pt-2 text-xs text-silver-dark dark:text-slate-400">{contact.recent_activities.map((entry, index) => <li key={`${contact.id}-${entry.happened_at}-${index}`}>{formatDate(entry.happened_at)} · {entry.activity_type.replace('_', ' ')} ({entry.channel}): {entry.notes}</li>)}</ul>}
                  <div className="mt-3 grid gap-2 md:grid-cols-[130px_150px_1fr_1fr_auto]">
                    <select aria-label="Activity channel" className="input" value={activity.channel || 'email'} onChange={(e) => setActivityForms({ ...activityForms, [contact.id]: { ...activity, channel: e.target.value } })}><option value="email">Email</option><option value="phone">Phone</option><option value="whatsapp">WhatsApp</option><option value="meeting">Meeting</option><option value="other">Other</option></select>
                    <select aria-label="Activity type" className="input" value={activity.activityType || 'note'} onChange={(e) => setActivityForms({ ...activityForms, [contact.id]: { ...activity, activityType: e.target.value } })}><option value="note">Note</option><option value="drafted">Drafted</option><option value="sent_manually">Sent manually</option><option value="reply_received">Reply received</option><option value="meeting">Meeting</option></select>
                    <input className="input" placeholder="Touch notes *" value={activity.notes || ''} onChange={(e) => setActivityForms({ ...activityForms, [contact.id]: { ...activity, notes: e.target.value } })} />
                    <input className="input" placeholder="Next step" value={activity.nextStep || ''} onChange={(e) => setActivityForms({ ...activityForms, [contact.id]: { ...activity, nextStep: e.target.value } })} />
                    <button type="button" className="btn-primary text-sm" onClick={() => logActivity(contact)}>Log touch</button>
                    <input className="input md:col-start-4" type="date" aria-label="Next follow-up date" value={activity.nextStepAt || ''} onChange={(e) => setActivityForms({ ...activityForms, [contact.id]: { ...activity, nextStepAt: e.target.value } })} />
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {overview?.reports?.length > 0 && <div className="card"><h3 className="font-heading font-semibold text-ink dark:text-slate-100">Recent automated reports</h3><ul className="mt-2 space-y-2 text-sm">{overview.reports.map((report) => <li key={report.id} className="flex flex-wrap justify-between gap-2"><span>{report.report_kind.replace('_', ' ')}</span><span className="text-silver-dark dark:text-slate-400">{formatDate(report.report_date)} · {report.summary.applicationsSubmitted ?? 0} applications · {report.summary.followUpsDue ?? 0} follow-ups due</span></li>)}</ul></div>}
    </section>
  );
}
