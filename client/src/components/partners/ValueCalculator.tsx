/**
 * Partner value estimator. Uses only the partner's own numbers. Nothing here
 * is a promise or a Huckleberry performance claim — it is plain arithmetic.
 */
import { useId, useState } from "react";

const usd = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

function Field({
  label,
  hint,
  value,
  onChange,
  min,
  max,
  step,
  suffix,
}: {
  label: string;
  hint: string;
  value: number;
  onChange: (n: number) => void;
  min: number;
  max: number;
  step: number;
  suffix?: string;
}) {
  const id = useId();
  return (
    <div className="p-calc-field">
      <label htmlFor={id}>
        {label}
        <output htmlFor={id}>
          {suffix === "$" ? usd(value) : value.toLocaleString("en-US")}
          {suffix && suffix !== "$" ? suffix : ""}
        </output>
      </label>
      <input id={id} type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} />
      <p>{hint}</p>
    </div>
  );
}

export function ValueCalculator() {
  const [clicks, setClicks] = useState(500);
  const [conv, setConv] = useState(3);
  const [monthly, setMonthly] = useState(35);
  const [months, setMonths] = useState(18);
  const [payout, setPayout] = useState(60);

  const customers = (clicks * conv) / 100;
  const ltv = monthly * months;
  const revenue = customers * ltv;
  const cost = customers * payout;
  const roi = cost > 0 ? revenue / cost : 0;

  return (
    <div className="p-calc">
      <div className="p-calc-inputs">
        <Field label="Referred visits per month" hint="Your assumption. Ask us for our current numbers." value={clicks} onChange={setClicks} min={50} max={5000} step={50} />
        <Field label="Your conversion rate" hint="From your own program data." value={conv} onChange={setConv} min={0.5} max={15} step={0.5} suffix="%" />
        <Field label="Average monthly fee per customer" hint="Monitoring plan or average order value." value={monthly} onChange={setMonthly} min={5} max={150} step={1} suffix="$" />
        <Field label="Average customer lifetime (months)" hint="Use 1 for one-time products like grab bars." value={months} onChange={setMonths} min={1} max={60} step={1} />
        <Field label="Payout per sale (CPA)" hint="What you would pay us per customer." value={payout} onChange={setPayout} min={5} max={300} step={5} suffix="$" />
      </div>
      <div className="p-calc-results" aria-live="polite">
        <p className="card-label">Estimate from your numbers</p>
        <dl>
          <div><dt>New customers / month</dt><dd>{customers.toFixed(1)}</dd></div>
          <div><dt>Lifetime revenue / month of referrals</dt><dd>{usd(revenue)}</dd></div>
          <div><dt>Your payout cost</dt><dd>{usd(cost)}</dd></div>
          <div className="p-calc-roi"><dt>Revenue per $1 of payout</dt><dd>${roi.toFixed(2)}</dd></div>
        </dl>
        <p className="p-calc-note">
          Arithmetic only — not a forecast, a guarantee, or a Huckleberry performance claim. Use your own
          program data; ask us for our current traffic numbers.
        </p>
      </div>
    </div>
  );
}
