/**
 * Partner application: three short steps plus a review. Validation sits next
 * to each field. Drafts are saved in this browser only. Submission opens the
 * applicant's email with the full application, and offers a copy fallback.
 */
import { useEffect, useMemo, useState, type FormEvent } from "react";
import { ArrowLeft, ArrowRight, CheckCircle2, Copy, Mail } from "lucide-react";
import { track } from "@vercel/analytics";
import { PageMeta } from "@/components/PageMeta";
import { PartnerShell } from "@/components/partners/PartnerShell";
import { mailtoLink, PARTNER_EMAIL, RESPONSE_TIME, verticals } from "@/lib/partnerData";

type Data = {
  name: string;
  title: string;
  email: string;
  company: string;
  website: string;
  track: string;
  products: string;
  program: string;
  network: string;
  pricingUrl: string;
  termsUrl: string;
  samples: string;
  goals: string;
  agreeNoPaidRank: boolean;
  agreeDisclosure: boolean;
  agreeSources: boolean;
};

const empty: Data = {
  name: "", title: "", email: "", company: "", website: "", track: "",
  products: "", program: "", network: "", pricingUrl: "", termsUrl: "", samples: "",
  goals: "", agreeNoPaidRank: false, agreeDisclosure: false, agreeSources: false,
};

const KEY = "mhl-partner-application";
const steps = ["Company", "Program", "Standards", "Review"];
const programs = ["CPA (per sale)", "Revenue share", "Hybrid", "Not sure yet"];
const networks = ["Impact", "CJ", "Awin / ShareASale", "Rakuten", "PartnerStack", "In-house program", "Other / not sure"];
const urlOk = (s: string) => !s || /^https?:\/\/\S+\.\S+/i.test(s.trim()) || /^[\w-]+(\.[\w-]+)+(\/\S*)?$/i.test(s.trim());

function validate(step: number, d: Data) {
  const e: Partial<Record<keyof Data, string>> = {};
  if (step === 0) {
    if (!d.name.trim()) e.name = "Enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(d.email.trim())) e.email = "Enter a work email, like name@company.com.";
    if (!d.company.trim()) e.company = "Enter your company name.";
    if (!d.website.trim() || !urlOk(d.website)) e.website = "Enter your website, like company.com.";
    if (!d.track) e.track = "Pick the closest category.";
  }
  if (step === 1) {
    if (d.products.trim().length < 10) e.products = "Tell us briefly what you sell (at least a sentence).";
    if (!d.program) e.program = "Pick a commission model, or \"Not sure yet\".";
    if (!urlOk(d.pricingUrl)) e.pricingUrl = "Enter a full link, or leave blank.";
    if (!urlOk(d.termsUrl)) e.termsUrl = "Enter a full link, or leave blank.";
  }
  if (step === 2) {
    if (!d.agreeNoPaidRank) e.agreeNoPaidRank = "Required to partner with us.";
    if (!d.agreeDisclosure) e.agreeDisclosure = "Required to partner with us.";
    if (!d.agreeSources) e.agreeSources = "Required to partner with us.";
  }
  return e;
}

export default function PartnerApply() {
  const [data, setData] = useState<Data>(() => {
    try {
      const saved = localStorage.getItem(KEY);
      const base = saved ? { ...empty, ...JSON.parse(saved) } : empty;
      const t = new URLSearchParams(window.location.search).get("track");
      return t && verticals.some((v) => v.slug === t) ? { ...base, track: t } : base;
    } catch {
      return empty;
    }
  });
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState<Partial<Record<keyof Data, string>>>({});
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(data)); } catch { /* storage unavailable */ }
  }, [data]);

  useEffect(() => { track("partner_apply_step", { step: steps[step] }); }, [step]);

  const set = <K extends keyof Data>(k: K, v: Data[K]) => setData((d) => ({ ...d, [k]: v }));

  const trackName = verticals.find((v) => v.slug === data.track)?.name ?? "";
  const summary = useMemo(
    () =>
      [
        "PARTNER APPLICATION — My Huckleberry Life",
        "",
        `Name: ${data.name}${data.title ? `, ${data.title}` : ""}`,
        `Email: ${data.email}`,
        `Company: ${data.company}`,
        `Website: ${data.website}`,
        `Track: ${trackName}`,
        "",
        `Products: ${data.products}`,
        `Commission model: ${data.program}`,
        `Network / platform: ${data.network || "—"}`,
        `Pricing page: ${data.pricingUrl || "—"}`,
        `Terms / returns page: ${data.termsUrl || "—"}`,
        `Samples for hands-on testing: ${data.samples || "—"}`,
        "",
        `Goals: ${data.goals || "—"}`,
        "",
        "Agreed: no paid rankings or guaranteed coverage; clear FTC disclosure; source-led coverage with published trade-offs.",
      ].join("\n"),
    [data, trackName],
  );

  function next(e?: FormEvent) {
    e?.preventDefault();
    const errs = validate(step, data);
    setErrors(errs);
    const first = Object.keys(errs)[0];
    if (first) {
      document.getElementById(`f-${first}`)?.focus();
      return;
    }
    setStep((s) => Math.min(s + 1, steps.length - 1));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function submit() {
    track("partner_apply_submit", { track: data.track });
    window.location.href = mailtoLink(`Partner application — ${data.company}`, summary);
    setSent(true);
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  const err = (k: keyof Data) =>
    errors[k] ? <p className="form-error" id={`e-${k}`}>{errors[k]}</p> : null;
  const aria = (k: keyof Data) => ({ id: `f-${k}`, "aria-invalid": errors[k] ? true : undefined, "aria-describedby": errors[k] ? `e-${k}` : undefined });

  return (
    <PartnerShell>
      <PageMeta title="Apply to Partner | My Huckleberry Life" description="Apply to the My Huckleberry Life partner program for senior home-safety and aging-in-place brands." path="/partners/apply" />
      <main id="main-content" className="p-page p-apply">
        <div className="shell p-apply-grid">
          <aside className="p-apply-side">
            <p className="eyebrow">Partner application</p>
            <h1>About four minutes. A person reads it.</h1>
            <p>You hear back within {RESPONSE_TIME}. Your draft saves in this browser as you type.</p>
            <ol className="p-stepper" aria-label="Application progress">
              {steps.map((s, i) => (
                <li key={s} className={i === step ? "is-current" : i < step ? "is-done" : ""} aria-current={i === step ? "step" : undefined}>
                  <span>{i < step ? "✓" : i + 1}</span> {s}
                </li>
              ))}
            </ol>
          </aside>

          <section className="p-apply-form" aria-live="polite">
            {sent ? (
              <div className="signup-success p-apply-done">
                <CheckCircle2 aria-hidden="true" />
                <div>
                  <strong>Your email app should be open with the application filled in.</strong>
                  <p>
                    Press send and you're done. If nothing opened, copy the application and email it to{" "}
                    <a href={`mailto:${PARTNER_EMAIL}`}>{PARTNER_EMAIL}</a>.
                  </p>
                  <div className="p-apply-nav">
                    <button type="button" className="button" onClick={copy}>
                      <Copy aria-hidden="true" /> {copied ? "Copied" : "Copy application"}
                    </button>
                    <button type="button" className="button button-ghost" onClick={submit}>
                      <Mail aria-hidden="true" /> Open email again
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={step < 3 ? next : (e) => { e.preventDefault(); submit(); }} noValidate>
                <h2>{step + 1}. {steps[step]}</h2>

                {step === 0 && (
                  <div className="p-fields">
                    <div className="p-field"><label htmlFor="f-name">Your name *</label><input {...aria("name")} value={data.name} onChange={(e) => set("name", e.target.value)} autoComplete="name" />{err("name")}</div>
                    <div className="p-field"><label htmlFor="f-title">Your role</label><input {...aria("title")} value={data.title} onChange={(e) => set("title", e.target.value)} placeholder="Affiliate manager, marketing director…" autoComplete="organization-title" /></div>
                    <div className="p-field"><label htmlFor="f-email">Work email *</label><input {...aria("email")} type="email" value={data.email} onChange={(e) => set("email", e.target.value)} autoComplete="email" />{err("email")}</div>
                    <div className="p-field"><label htmlFor="f-company">Company *</label><input {...aria("company")} value={data.company} onChange={(e) => set("company", e.target.value)} autoComplete="organization" />{err("company")}</div>
                    <div className="p-field p-field-wide"><label htmlFor="f-website">Website *</label><input {...aria("website")} value={data.website} onChange={(e) => set("website", e.target.value)} placeholder="company.com" inputMode="url" />{err("website")}</div>
                    <fieldset className="p-field p-field-wide" aria-describedby={errors.track ? "e-track" : undefined}>
                      <legend>Closest category *</legend>
                      <div className="p-radio-grid">
                        {verticals.map((v, i) => (
                          <label key={v.slug} className={data.track === v.slug ? "is-on" : ""}>
                            <input type="radio" name="track" id={i === 0 ? "f-track" : undefined} checked={data.track === v.slug} onChange={() => set("track", v.slug)} />
                            {v.name}
                          </label>
                        ))}
                      </div>
                      {err("track")}
                    </fieldset>
                  </div>
                )}

                {step === 1 && (
                  <div className="p-fields">
                    <div className="p-field p-field-wide"><label htmlFor="f-products">What do you sell, and who uses it? *</label><textarea {...aria("products")} rows={4} value={data.products} onChange={(e) => set("products", e.target.value)} />{err("products")}</div>
                    <fieldset className="p-field p-field-wide">
                      <legend>Commission model *</legend>
                      <div className="p-radio-grid">
                        {programs.map((p, i) => (
                          <label key={p} className={data.program === p ? "is-on" : ""}>
                            <input type="radio" name="program" id={i === 0 ? "f-program" : undefined} checked={data.program === p} onChange={() => set("program", p)} />
                            {p}
                          </label>
                        ))}
                      </div>
                      {err("program")}
                    </fieldset>
                    <div className="p-field"><label htmlFor="f-network">Network or platform</label>
                      <select {...aria("network")} value={data.network} onChange={(e) => set("network", e.target.value)}>
                        <option value="">Select…</option>
                        {networks.map((n) => <option key={n}>{n}</option>)}
                      </select>
                    </div>
                    <div className="p-field"><label htmlFor="f-samples">Samples for hands-on testing?</label>
                      <select {...aria("samples")} value={data.samples} onChange={(e) => set("samples", e.target.value)}>
                        <option value="">Select…</option>
                        <option>Yes</option><option>Possibly</option><option>No</option>
                      </select>
                    </div>
                    <div className="p-field"><label htmlFor="f-pricingUrl">Public pricing page</label><input {...aria("pricingUrl")} value={data.pricingUrl} onChange={(e) => set("pricingUrl", e.target.value)} inputMode="url" />{err("pricingUrl")}</div>
                    <div className="p-field"><label htmlFor="f-termsUrl">Terms, cancellation, or returns page</label><input {...aria("termsUrl")} value={data.termsUrl} onChange={(e) => set("termsUrl", e.target.value)} inputMode="url" />{err("termsUrl")}</div>
                    <div className="p-field p-field-wide"><label htmlFor="f-goals">What would a good partnership look like for you?</label><textarea {...aria("goals")} rows={3} value={data.goals} onChange={(e) => set("goals", e.target.value)} /></div>
                  </div>
                )}

                {step === 2 && (
                  <div className="p-agree">
                    <p>These are the terms every partner works under. They're the reason families trust what we publish.</p>
                    {([
                      ["agreeNoPaidRank", "I understand commissions do not buy rankings, scores, or guaranteed positive coverage."],
                      ["agreeDisclosure", "I understand every affiliate link will be clearly disclosed to readers."],
                      ["agreeSources", "I understand coverage is source-led and will include the trade-offs and limits stated in our own materials."],
                    ] as const).map(([k, label]) => (
                      <div key={k} className="p-check">
                        <label>
                          <input type="checkbox" {...aria(k)} checked={data[k]} onChange={(e) => set(k, e.target.checked)} />
                          <span>{label}</span>
                        </label>
                        {err(k)}
                      </div>
                    ))}
                  </div>
                )}

                {step === 3 && (
                  <div className="p-review">
                    <p>Check it over. Pressing submit opens your email with this application filled in, addressed to {PARTNER_EMAIL}.</p>
                    <pre>{summary}</pre>
                  </div>
                )}

                <div className="p-apply-nav">
                  {step > 0 && (
                    <button type="button" className="button button-ghost" onClick={() => setStep((s) => s - 1)}>
                      <ArrowLeft aria-hidden="true" /> Back
                    </button>
                  )}
                  <button type="submit" className="button">
                    {step < 3 ? <>Continue <ArrowRight aria-hidden="true" /></> : <>Submit application <Mail aria-hidden="true" /></>}
                  </button>
                </div>
              </form>
            )}
          </section>
        </div>
      </main>
    </PartnerShell>
  );
}
