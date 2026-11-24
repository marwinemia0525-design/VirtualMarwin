import { useMemo, useState } from "react";
import type { CSSProperties } from "react";
import { Calculator, Clock, DollarSign, TrendingUp, CalendarCheck } from "lucide-react";
import { CALENDLY, CasePage } from "@/site/components/case/Case";

const fmt = (n: number) =>
  n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

interface FieldProps {
  label: string;
  value: number;
  onChange: (v: number) => void;
  min: number;
  max: number;
  step: number;
  suffix?: string;
}

const Field = ({ label, value, onChange, min, max, step, suffix }: FieldProps) => (
  <div className="roi-field">
    <div className="roi-field__row">
      <label className="roi-field__label">{label}</label>
      <span className="roi-field__value">
        {value.toLocaleString()} {suffix}
      </span>
    </div>
    <input
      type="range"
      min={min}
      max={max}
      step={step}
      value={value}
      onChange={(e) => onChange(Number(e.target.value))}
      className="roi-range"
      style={{ "--p": `${((value - min) / (max - min)) * 100}%` } as CSSProperties}
      aria-label={label}
    />
  </div>
);

const RoiCalculator = () => {
  const [tasksPerWeek, setTasksPerWeek] = useState(50);
  const [minutesPerTask, setMinutesPerTask] = useState(10);
  const [hourlyRate, setHourlyRate] = useState(25);
  const [people, setPeople] = useState(1);
  const [buildCost, setBuildCost] = useState(1500);
  const [monthlyCost, setMonthlyCost] = useState(100);

  const r = useMemo(() => {
    const hoursPerMonth = (tasksPerWeek * minutesPerTask * people * 4.33) / 60;
    const grossMonthly = hoursPerMonth * hourlyRate;
    const netMonthly = grossMonthly - monthlyCost;
    const yearOne = netMonthly * 12 - buildCost;
    const roiPct = buildCost + monthlyCost * 12 > 0 ? (yearOne / (buildCost + monthlyCost * 12)) * 100 : 0;
    const paybackMonths = netMonthly > 0 ? buildCost / netMonthly : Infinity;
    return { hoursPerMonth, grossMonthly, netMonthly, yearOne, roiPct, paybackMonths };
  }, [tasksPerWeek, minutesPerTask, hourlyRate, people, buildCost, monthlyCost]);

  const positive = r.netMonthly > 0;

  return (
    <CasePage back="Back to marwinai.com" backTo="/" className="roi">
      <header className="cx-hero roi-hero">
        <div className="roi-hero__row">
          <span className="cx-icon roi-hero__icon">
            <Calculator aria-hidden="true" />
          </span>
          <h1 className="cx-title roi-title">
            <span>Workflow ROI</span> <b>Estimator</b>
          </h1>
        </div>
        <p className="cx-lede">
          Estimate what a repetitive task really costs your business, and what automating it saves.
          Adjust the sliders to match your workflow.
        </p>
      </header>

      <div className="roi-grid">
        <section aria-label="Your workflow inputs" className="cx-card roi-inputs">
          <h2 className="cx-sub">Your workflow</h2>
          <Field label="Times the task happens per week" value={tasksPerWeek} onChange={setTasksPerWeek} min={1} max={500} step={1} suffix="times" />
          <Field label="Minutes spent each time" value={minutesPerTask} onChange={setMinutesPerTask} min={1} max={120} step={1} suffix="min" />
          <Field label="Hourly cost of the person doing it" value={hourlyRate} onChange={setHourlyRate} min={5} max={200} step={5} suffix="USD/hr" />
          <Field label="People doing this task" value={people} onChange={setPeople} min={1} max={20} step={1} suffix={people === 1 ? "person" : "people"} />
          <h2 className="cx-sub">Automation investment</h2>
          <Field label="One-time build cost" value={buildCost} onChange={setBuildCost} min={0} max={10000} step={100} suffix="USD" />
          <Field label="Monthly tools and maintenance" value={monthlyCost} onChange={setMonthlyCost} min={0} max={1000} step={10} suffix="USD/mo" />
        </section>

        <section aria-label="Estimated results" className="roi-results">
          <div className="roi-result">
            <div className="roi-result__label">
              <Clock aria-hidden="true" /> Hours freed per month
            </div>
            <div className="roi-result__value">{r.hoursPerMonth.toFixed(0)} hrs</div>
          </div>

          <div className="roi-result">
            <div className="roi-result__label">
              <DollarSign aria-hidden="true" /> Net savings per month
            </div>
            <div className={`roi-result__value ${positive ? "is-up" : "is-down"}`}>{fmt(r.netMonthly)}</div>
          </div>

          <div className="roi-result">
            <div className="roi-result__label">
              <TrendingUp aria-hidden="true" /> First-year return
            </div>
            <div className={`roi-result__value ${r.yearOne > 0 ? "is-up" : "is-down"}`}>{fmt(r.yearOne)}</div>
            <div className="roi-result__foot">
              {Number.isFinite(r.paybackMonths) && r.paybackMonths > 0
                ? `Pays for itself in ${r.paybackMonths < 1 ? "under a month" : `${r.paybackMonths.toFixed(1)} months`} · ${r.roiPct.toFixed(0)}% first-year ROI`
                : "Adjust the inputs to see payback time"}
            </div>
          </div>

          <a href={CALENDLY} target="_blank" rel="noopener noreferrer" className="cx-btn roi-cta">
            <CalendarCheck aria-hidden="true" />
            These numbers look good? Book a free call
          </a>
          <p className="cx-note roi-note">Estimates only. Real projects get a scoped proposal with exact pricing.</p>
        </section>
      </div>
    </CasePage>
  );
};

export default RoiCalculator;
