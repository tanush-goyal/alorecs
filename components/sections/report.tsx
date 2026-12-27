"use client";

import { NumberTicker } from "@/components/ui/number-ticker";
import { report } from "@/lib/content";

const money = (n: number) => `${n < 0 ? "−" : ""}$${Math.abs(n).toLocaleString("en-US")}`;
const total = report.rows.reduce((sum, row) => sum + row.amount, 0);

export function Report() {
  return (
    <section aria-labelledby="report-heading" className="on-plum band bg-plum text-white">
      <div className="wrap flex flex-col items-center gap-10 lg:flex-row lg:items-center lg:justify-center lg:gap-18">
        <div className="w-full max-w-[460px] lg:max-w-[31rem] lg:flex-1">
          <h2 id="report-heading" className="text-section">
            {report.heading.map((line) => (
              <span key={line} className="block">
                {line}{" "}
              </span>
            ))}
          </h2>
          <p className="mt-4 max-w-[36em] text-intro">{report.text}</p>
        </div>
        <figure className="w-full max-w-[460px] rounded-[20px] bg-white p-6 text-plum sm:p-7">
          <h3 className="mb-2.5 text-[1.375rem] leading-tight font-semibold">{report.title}</h3>
          <dl className="tabular-nums">
            {report.rows.map((row) => (
              <div key={row.label} className="flex justify-between gap-4 border-b border-pale-plum py-2.5 text-label">
                <dt>{row.label}</dt>
                <dd>{money(row.amount)}</dd>
              </div>
            ))}
            <div className="mt-4 flex flex-wrap items-baseline justify-between gap-4 rounded-[10px] bg-yellow px-4 py-3 font-semibold">
              <dt>{report.totalLabel}</dt>
              <dd className="text-[1.75rem] leading-tight">
                <NumberTicker value={total} format={money} />
              </dd>
            </div>
          </dl>
          <figcaption className="mt-3 text-note">{report.note}</figcaption>
        </figure>
      </div>
    </section>
  );
}
