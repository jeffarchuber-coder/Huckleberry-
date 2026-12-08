/**
 * Vertical landing page for one partner track (medical alerts, home
 * modification, aging-in-place tech, affiliate networks).
 */
import { ArrowRight, Check, CircleHelp, FileText, X } from "lucide-react";
import { Link, useParams } from "wouter";
import { PageMeta } from "@/components/PageMeta";
import { PartnerShell } from "@/components/partners/PartnerShell";
import NotFound from "@/pages/NotFound";
import { marketFacts, RESPONSE_TIME, verticals } from "@/lib/partnerData";
import { ExternalLink } from "lucide-react";

export default function PartnerVertical() {
  const { vertical } = useParams<{ vertical: string }>();
  const v = verticals.find((x) => x.slug === vertical);
  if (!v) return <NotFound />;
  const isNetworks = v.slug === "networks";
  const facts = v.slug === "medical-alerts" || v.slug === "home-modification" ? marketFacts.slice(2, 5) : marketFacts.slice(0, 3);

  return (
    <PartnerShell>
      <PageMeta title={`${v.name} Partners | My Huckleberry Life`} description={v.deck} path={`/partners/${v.slug}`} />
      <main id="main-content" className="p-page">
        <section className="p-hero p-hero-vertical" aria-labelledby="pv-title">
          <div className="shell p-hero-grid">
            <div>
              <p className="eyebrow">{v.eyebrow}</p>
              <h1 id="pv-title">{v.headline}</h1>
              <p className="lede">{v.deck}</p>
              <div className="p-hero-actions">
                <Link href={`/partners/apply?track=${v.slug}`} className="button">
                  Apply for this track <ArrowRight aria-hidden="true" />
                </Link>
                <Link href="/partners/media-kit" className="button button-ghost">
                  Media kit
                </Link>
              </div>
            </div>
            <figure className="p-hero-figure">
              <img src={v.image} alt={v.imageAlt} decoding="async" fetchPriority="high" />
            </figure>
          </div>
        </section>

        <section className="p-section p-facts" aria-labelledby="pv-facts">
          <div className="shell">
            <div className="section-kicker">
              <span>01</span>
              <h2 id="pv-facts">Why it matters now</h2>
            </div>
            <ul className="p-fact-grid">
              {facts.map((f) => (
                <li key={f.label}>
                  <strong>{f.value}</strong>
                  <span>{f.label}</span>
                  <a href={f.url} target="_blank" rel="noopener noreferrer">
                    {f.source} <ExternalLink aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="p-section" aria-labelledby="pv-scope">
          <div className="shell p-two-col">
            <div>
              <div className="section-kicker">
                <span>02</span>
                <h2 id="pv-scope">{isNetworks ? "Publisher profile" : "What we cover"}</h2>
              </div>
              <ul className="p-check-list">
                {v.products.map((p) => (
                  <li key={p}><Check aria-hidden="true" /> {p}</li>
                ))}
              </ul>
            </div>
            <div>
              <div className="section-kicker">
                <span>03</span>
                <h2>{isNetworks ? "Traffic we never send" : "What families ask us"}</h2>
              </div>
              <ul className={isNetworks ? "p-check-list p-no-list" : "p-check-list p-ask-list"}>
                {v.whatReadersAsk.map((q) =>
                  isNetworks ? (
                    <li key={q}><X aria-hidden="true" /> {q}</li>
                  ) : (
                    <li key={q}><CircleHelp aria-hidden="true" /> {q}</li>
                  ),
                )}
              </ul>
              {!isNetworks && <p className="p-small">If your materials answer these plainly, your product is easier to recommend.</p>}
            </div>
          </div>
        </section>

        <section className="p-section p-dark" aria-labelledby="pv-formats">
          <div className="shell">
            <div className="section-kicker light">
              <span>04</span>
              <h2 id="pv-formats">{isNetworks ? "What that means for your program" : "How we cover partners"}</h2>
            </div>
            <div className="p-card-grid p-card-grid-dark">
              {v.formats.map((f) => (
                <article key={f.title} className="p-card">
                  <h3>{f.title}</h3>
                  <p>{f.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="p-section" aria-labelledby="pv-need">
          <div className="shell p-two-col">
            <div>
              <div className="section-kicker">
                <span>05</span>
                <h2 id="pv-need">What we'll ask you for</h2>
              </div>
              <ul className="p-check-list">
                {v.whatWeNeed.map((n) => (
                  <li key={n}><FileText aria-hidden="true" /> {n}</li>
                ))}
              </ul>
            </div>
            <aside className="p-cta-card">
              <p className="card-label">Next step</p>
              <h3>Apply in about four minutes.</h3>
              <p>A person reads every application. You hear back within {RESPONSE_TIME}.</p>
              <Link href={`/partners/apply?track=${v.slug}`} className="button">
                Apply for this track <ArrowRight aria-hidden="true" />
              </Link>
            </aside>
          </div>
        </section>
      </main>
    </PartnerShell>
  );
}
