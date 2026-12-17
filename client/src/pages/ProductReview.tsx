/** Fort Myers Field Guide: product briefs are source-led, caveat-forward, and never masquerade as testing. */
import { ExternalLink, FileText, ShieldAlert } from "lucide-react";
import { Link, useRoute } from "wouter";
import { PageMeta } from "@/components/PageMeta";
import { SiteShell } from "@/components/SiteShell";
import { FALL_PREVENTION_SOURCE, MEDICAL_ALERT_CONTEXT_SOURCE, reviewCategories, reviewPath, reviews, type Review, type ReviewSource } from "@/lib/reviewData";

function sourceList(review: Review): ReviewSource[] {
  const list: ReviewSource[] = review.sources ? [...review.sources] : [
    { label: `${review.brand} product details`, url: review.officialUrl },
    ...(review.supportUrl ? [{ label: `${review.brand} support materials`, url: review.supportUrl }] : []),
    ...(review.termsUrl ? [{ label: "Terms, service, or cancellation details", url: review.termsUrl }] : []),
    ...(review.privacyUrl ? [{ label: "Privacy policy", url: review.privacyUrl }] : []),
  ];
  if (review.category === "medical-alerts") list.push({ label: "National Council on Aging: medical-alert resources", url: MEDICAL_ALERT_CONTEXT_SOURCE });
  if (review.category === "fall-prevention") list.push({ label: "CDC STEADI: fall-prevention resources", url: FALL_PREVENTION_SOURCE });
  return list;
}

export default function ProductReview() {
  const [, params] = useRoute("/reviews/:category/:slug");
  const review = reviews.find((entry) => entry.category === params?.category && entry.slug === params?.slug);
  if (!review) return <SiteShell><main id="main-content" className="reading-page"><div className="reading-shell"><p className="eyebrow">Research brief</p><h1>That brief is not on the desk.</h1><p className="page-deck">Return to the review hub to see the current research-based guides.</p><Link href="/reviews" className="button">See review hub</Link></div></main></SiteShell>;

  const category = reviewCategories[review.category];
  const isService = review.category === "medical-alerts" && !review.sources;
  const basis = review.sourceBasis ?? "current manufacturer materials";
  const officialLabel = review.sources ? review.sources[0].label : "Official product details";

  return (
    <SiteShell>
      <PageMeta title={`${review.product} Research Brief`} description={`A source-led, research-based guide to ${review.product} by ${review.brand}, including limits and questions to ask.`} path={reviewPath(review)} />
      <main id="main-content" className="review-page">
        <header className="review-header"><div className="reading-shell"><Link href={category.hub} className="back-link">← {category.hubLabel}</Link><p className="eyebrow">Research-based brief · {review.format}</p><h1>{review.product}</h1><p className="review-brand-heading">{review.brand}</p><p className="page-deck">{review.summary}</p><p className="research-stamp"><FileText aria-hidden="true" />We reviewed {basis} on {review.reviewedOn}. We have not independently lab-tested this product.</p></div></header>
        <article className="reading-shell review-article">
          <section><h2>The buyer question</h2><p className="buyer-question">{review.buyerQuestion}</p></section>
          <section><h2>{review.sources ? "What the published sources say" : "What the maker currently lists"}</h2><ul className="evidence-list">{review.verified.map((item) => <li key={item}>{item}</li>)}</ul></section>
          <section className="caution-section"><ShieldAlert aria-hidden="true" /><div><h2>Where this may not fit</h2><ul>{review.cautions.map((item) => <li key={item}>{item}</li>)}</ul></div></section>
          {review.openQuestions?.length ? <section><h2>Still to confirm</h2><ul className="open-questions">{review.openQuestions.map((item) => <li key={item}>{item}</li>)}</ul></section> : null}
          <section><h2>Before anyone orders</h2><p>{isService
            ? "Read the official product, support, terms, and privacy materials. Confirm current service terms, coverage, installation or activation needs, and the return process directly with the manufacturer."
            : "Confirm the exact model number, weight capacity, fit, installation instructions, warranty, and return policy with the manufacturer or seller. Prices and availability change, so check the live listing."} My Huckleberry Life has not placed an affiliate purchase link on this research page.</p><div className="source-actions"><a className="button" href={review.officialUrl} target="_blank" rel="noreferrer">{officialLabel} <ExternalLink aria-hidden="true" /></a>{review.supportUrl ? <a className="text-link" href={review.supportUrl} target="_blank" rel="noreferrer">Support or manual <ExternalLink aria-hidden="true" /></a> : null}</div></section>
          <section><h2>Sources{isService ? " and terms" : ""}</h2><ul className="source-list">{sourceList(review).map((source) => <li key={source.url}><a href={source.url} target="_blank" rel="noreferrer">{source.label}</a></li>)}</ul></section>
          <p className="update-note">Last source check: {review.reviewedOn}. Send corrections or product updates through our <Link href="/contact">contact page</Link>.</p>
        </article>
      </main>
    </SiteShell>
  );
}
