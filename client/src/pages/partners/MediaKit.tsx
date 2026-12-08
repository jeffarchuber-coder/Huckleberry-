/**
 * Media kit: one printable page a partner can forward internally.
 * Audience metrics show only when real; otherwise "on request".
 */
import { ArrowRight, ExternalLink, Printer, Mail } from "lucide-react";
import { Link } from "wouter";
import { track } from "@vercel/analytics";
import { PageMeta } from "@/components/PageMeta";
import { PartnerShell } from "@/components/partners/PartnerShell";
import {
  audienceMetrics,
  audiences,
  mailtoLink,
  marketFacts,
  PARTNER_EMAIL,
  publicationFacts,
  verticals,
  weAccept,
  weDecline,
} from "@/lib/partnerData";

export default function MediaKit() {
  const requestBody = "Hi Jeff,\n\nPlease send current audience numbers for My Huckleberry Life.\n\nCompany:\nProduct category:\nProgram / network:\n";
  return (
    <PartnerShell>
      <PageMeta
        title="Media Kit | My Huckleberry Life Partner Program"
        description="My Huckleberry Life media kit: audience, coverage formats, editorial standards, and partnership terms for senior home-safety brands."
        path="/partners/media-kit"
      />
      <main id="main-content" className="p-page p-kit">
        <section className="p-kit-head">
          <div className="shell p-kit-head-grid">
            <div>
              <p className="eyebrow">Media kit · {new Date().getFullYear()}</p>
              <h1>My Huckleberry Life</h1>
              <p className="lede">
                A trust-first publication helping older adults and their families stay safe and independent at
                home. Fort Myers, Florida. Serving readers across the United States.
              </p>
            </div>
            <div className="p-kit-actions">
              <button type="button" className="button" onClick={() => { track("media_kit_print"); window.print(); }}>
                <Printer aria-hidden="true" /> Print or save as PDF
              </button>
              <a className="button button-ghost" href={mailtoLink("Media kit request — audience numbers", requestBody)} onClick={() => track("media_kit_request")}>
                <Mail aria-hidden="true" /> Request current numbers
              </a>
            </div>
          </div>
        </section>

        <div className="shell p-kit-body">
          <section aria-labelledby="k-numbers">
            <h2 id="k-numbers">Audience numbers</h2>
            <table className="p-table">
              <thead>
                <tr><th scope="col">Metric</th><th scope="col">Figure</th><th scope="col">As of</th></tr>
              </thead>
              <tbody>
                {audienceMetrics.map((m) => (
                  <tr key={m.label}>
                    <th scope="row">{m.label}</th>
                    <td>{m.value ?? <em>Shared on request</em>}</td>
                    <td>{m.asOf ?? "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="p-small">We send current figures with the date and the analytics tool they came from. We don't publish rounded numbers we can't back up.</p>
          </section>

          <section aria-labelledby="k-pub">
            <h2 id="k-pub">The publication, verifiable today</h2>
            <ul className="p-kit-stats">
              {publicationFacts.map((f) => (
                <li key={f.label}><strong>{f.value}</strong><span>{f.label}</span></li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="k-aud">
            <h2 id="k-aud">Who we write for</h2>
            <dl className="p-kit-dl">
              {audiences.map((a) => (
                <div key={a.title}><dt>{a.title}</dt><dd>{a.body}</dd></div>
              ))}
            </dl>
          </section>

          <section aria-labelledby="k-market">
            <h2 id="k-market">Market context</h2>
            <table className="p-table">
              <thead>
                <tr><th scope="col">Figure</th><th scope="col">What it measures</th><th scope="col">Source</th></tr>
              </thead>
              <tbody>
                {marketFacts.map((f) => (
                  <tr key={f.label}>
                    <th scope="row">{f.value}</th>
                    <td>{f.label}</td>
                    <td><a href={f.url} target="_blank" rel="noopener noreferrer">{f.source} <ExternalLink aria-hidden="true" /></a></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          <section aria-labelledby="k-cats">
            <h2 id="k-cats">Categories and coverage formats</h2>
            <div className="p-kit-cats">
              {verticals.filter((v) => v.slug !== "networks").map((v) => (
                <article key={v.slug}>
                  <h3>{v.name}</h3>
                  <ul>{v.formats.map((f) => <li key={f.title}><strong>{f.title}.</strong> {f.body}</li>)}</ul>
                </article>
              ))}
            </div>
          </section>

          <section aria-labelledby="k-terms" className="p-two-col">
            <div>
              <h2 id="k-terms">We accept</h2>
              <ul>{weAccept.map((t) => <li key={t}>{t}</li>)}</ul>
            </div>
            <div>
              <h2>We decline</h2>
              <ul>{weDecline.map((t) => <li key={t}>{t}</li>)}</ul>
            </div>
          </section>

          <section aria-labelledby="k-contact" className="p-kit-contact">
            <h2 id="k-contact">Contact</h2>
            <p>
              <strong>My Huckleberry Life LLC</strong> · Fort Myers, Florida<br />
              Partnerships: <a href={`mailto:${PARTNER_EMAIL}`}>{PARTNER_EMAIL}</a><br />
              Web: myhuckleberrylife.com/partners
            </p>
            <Link href="/partners/apply" className="button p-no-print">
              Apply to partner <ArrowRight aria-hidden="true" />
            </Link>
          </section>
        </div>
      </main>
    </PartnerShell>
  );
}
