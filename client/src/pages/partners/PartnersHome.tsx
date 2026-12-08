/**
 * Partner program hub. Trust-first pitch to brand partners and affiliate
 * managers: verified market facts, what we accept and decline, interactive
 * fit check and value estimator, process, FAQ.
 */
import { ArrowRight, Check, ExternalLink, ShieldCheck, X } from "lucide-react";
import { Link } from "wouter";
import { PageMeta } from "@/components/PageMeta";
import { PartnerShell } from "@/components/partners/PartnerShell";
import { FitCheck } from "@/components/partners/FitCheck";
import { ValueCalculator } from "@/components/partners/ValueCalculator";
import {
  IMG,
  audiences,
  faqs,
  marketFacts,
  partnerSteps,
  publicationFacts,
  RESPONSE_TIME,
  verticals,
  weAccept,
  weDecline,
} from "@/lib/partnerData";

export default function PartnersHome() {
  return (
    <PartnerShell>
      <PageMeta
        title="Partner With My Huckleberry Life | Trust-First Senior Home Safety Publisher"
        description="Partner program for medical alert, home monitoring, grab bar, bath safety, and aging-in-place brands. Source-led coverage, clear disclosure, no paid rankings."
        path="/partners"
      />
      <main id="main-content" className="p-page">
        {/* HERO */}
        <section className="p-hero" aria-labelledby="p-hero-title">
          <div className="shell p-hero-grid">
            <div>
              <p className="eyebrow">Partner program · Senior home safety & aging in place</p>
              <h1 id="p-hero-title">Our readers trust us. That is what you're partnering with.</h1>
              <p className="lede">
                My Huckleberry Life helps families keep older adults safe and independent at home — medical
                alerts, home monitoring, grab bars, bath safety, and the small fixes that prevent a fall. We
                send you buyers who have already read the fine print.
              </p>
              <div className="p-hero-actions">
                <Link href="/partners/apply" className="button">
                  Apply to partner <ArrowRight aria-hidden="true" />
                </Link>
                <Link href="/partners/media-kit" className="button button-ghost">
                  View the media kit
                </Link>
              </div>
              <ul className="p-hero-proof">
                <li><Check aria-hidden="true" /> No paid rankings</li>
                <li><Check aria-hidden="true" /> FTC-compliant disclosure</li>
                <li><Check aria-hidden="true" /> Reply within {RESPONSE_TIME}</li>
              </ul>
            </div>
            <figure className="p-hero-figure">
              <img
                src={IMG.heroWalk}
                width="1200"
                height="675"
                alt="An older woman and her adult son walking through a bright Florida living room, pointing out a clear walking path."
                fetchPriority="high"
                decoding="async"
              />
              <figcaption>
                <ShieldCheck aria-hidden="true" /> Written for the family at the kitchen table.
              </figcaption>
            </figure>
          </div>
        </section>

        {/* MARKET FACTS */}
        <section className="p-section p-facts" aria-labelledby="p-market">
          <div className="shell">
            <div className="section-kicker">
              <span>01</span>
              <h2 id="p-market">The market, with sources</h2>
            </div>
            <p className="p-section-deck">Every number below links to the page it came from. Click any of them.</p>
            <ul className="p-fact-grid">
              {marketFacts.map((f) => (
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

        {/* WHY US — dark */}
        <section className="p-section p-dark" aria-labelledby="p-why">
          <div className="shell p-why-grid">
            <div>
              <div className="section-kicker light">
                <span>02</span>
                <h2 id="p-why">Built on trust, not traffic tricks</h2>
              </div>
              <p className="lede compact">
                A medical alert or a grab bar is a decision about someone you love. We built the publication
                to answer the questions families ask before they buy — with the source linked every time.
              </p>
              <ul className="p-pub-facts">
                {publicationFacts.map((f) => (
                  <li key={f.label}>
                    <strong>{f.value}</strong>
                    <span>{f.label}</span>
                  </li>
                ))}
              </ul>
              <Link href="/how-we-review" className="button button-light">
                Read our five editorial standards <ArrowRight aria-hidden="true" />
              </Link>
            </div>
            <figure className="p-why-figure">
              <img src={IMG.grabBar} width="900" height="1350" decoding="async" alt="A wood-finish grab bar mounted securely beside a bathroom doorway." />
              <figcaption>The fixes are usually small. Finding them is the hard part.</figcaption>
            </figure>
          </div>
        </section>

        {/* AUDIENCE */}
        <section className="p-section" aria-labelledby="p-audience">
          <div className="shell">
            <div className="section-kicker">
              <span>03</span>
              <h2 id="p-audience">Who we write for</h2>
            </div>
            <div className="p-card-grid">
              {audiences.map((a) => (
                <article key={a.title} className="p-card">
                  <h3>{a.title}</h3>
                  <p>{a.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* VERTICALS */}
        <section className="p-section p-alt" id="verticals" aria-labelledby="p-verticals">
          <div className="shell">
            <div className="section-kicker">
              <span>04</span>
              <h2 id="p-verticals">Partner tracks</h2>
            </div>
            <div className="p-vertical-grid">
              {verticals.map((v, i) => (
                <Link key={v.slug} href={`/partners/${v.slug}`} className="p-vertical">
                  <span className="p-vertical-num">{String(i + 1).padStart(2, "0")}</span>
                  <h3>{v.name}</h3>
                  <p>{v.eyebrow}</p>
                  <span className="text-link">
                    See the track <ArrowRight aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ACCEPT / DECLINE */}
        <section className="p-section" aria-labelledby="p-rules">
          <div className="shell">
            <div className="section-kicker">
              <span>05</span>
              <h2 id="p-rules">What we accept. What we decline.</h2>
            </div>
            <p className="p-section-deck">In writing, before you apply. The second list is why the first one works.</p>
            <div className="p-rules-grid">
              <div className="p-rules p-rules-yes">
                <h3>We accept</h3>
                <ul>
                  {weAccept.map((t) => (
                    <li key={t}><Check aria-hidden="true" /> {t}</li>
                  ))}
                </ul>
              </div>
              <div className="p-rules p-rules-no">
                <h3>We decline</h3>
                <ul>
                  {weDecline.map((t) => (
                    <li key={t}><X aria-hidden="true" /> {t}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* INTERACTIVE */}
        <section className="p-section p-alt" aria-labelledby="p-fit">
          <div className="shell p-tools-grid">
            <div>
              <div className="section-kicker">
                <span>06</span>
                <h2 id="p-fit">Are we a fit? 30 seconds.</h2>
              </div>
              <FitCheck />
            </div>
            <div>
              <div className="section-kicker">
                <span>07</span>
                <h2 id="p-calc">Run your own numbers</h2>
              </div>
              <ValueCalculator />
            </div>
          </div>
        </section>

        {/* PROCESS */}
        <section className="p-section" aria-labelledby="p-process">
          <div className="shell">
            <div className="section-kicker">
              <span>08</span>
              <h2 id="p-process">How partnership works</h2>
            </div>
            <ol className="p-steps">
              {partnerSteps.map((s) => (
                <li key={s.step}>
                  <span>{s.step}</span>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* FAQ */}
        <section className="p-section p-alt" aria-labelledby="p-faq">
          <div className="shell p-faq-grid">
            <div className="section-kicker">
              <span>09</span>
              <h2 id="p-faq">Straight answers</h2>
            </div>
            <div className="p-faq">
              {faqs.map((f) => (
                <details key={f.q}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* FOUNDER / CLOSE */}
        <section className="closing-section" aria-labelledby="p-close">
          <div className="shell closing-grid">
            <div>
              <p className="eyebrow">From the founder</p>
              <h2 id="p-close">Nobody pays us to tell families what to buy.</h2>
              <p className="lede compact">
                We came out of restaurants and more than 20 years of outside sales, sitting at kitchen tables in
                other people's houses. If your product helps an older adult stay safe at home and you'll stand
                behind your terms in writing, we want to tell families about it. — Jeff, My Huckleberry Life
              </p>
            </div>
            <div className="p-close-actions">
              <Link href="/partners/apply" className="button">
                Apply to partner <ArrowRight aria-hidden="true" />
              </Link>
              <Link href="/partners/media-kit" className="text-link">
                Or start with the media kit <ArrowRight aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </main>
    </PartnerShell>
  );
}
