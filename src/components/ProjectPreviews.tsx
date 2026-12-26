import { CheckCircle2, ShieldCheck, TrendingUp, Milk, Users, FileText, Package } from 'lucide-react';

interface PreviewProps {
  type: 'voucher' | 'stockmind' | 'dairy';
}

function SampleDataBadge() {
  return (
    <span className="inline-flex items-center gap-1 rounded border border-[#E4E4DD] bg-[#FAFAF7] px-1.5 py-0.5 font-mono text-[9px] font-medium uppercase tracking-[0.12em] text-[#687080]">
      Sample data
    </span>
  );
}

export function ProjectDashboardPreview({ type }: PreviewProps) {
  if (type === 'voucher') {
    return (
      <div className="flex h-full w-full flex-col gap-3 rounded-xl border border-[#E4E4DD] bg-white p-3.5 sm:p-4 text-left product-shadow">
        {/* Window chrome */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E4E4DD] pb-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#E4E4DD]" />
            <span className="h-2 w-2 rounded-full bg-[#CFCFC5]" />
            <span className="h-2 w-2 rounded-full bg-[#2F4BFF]/70" />
            <span className="ml-2 font-mono text-[10px] text-[#424856]">
              expense-voucher-preview
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <SampleDataBadge />
            <span className="inline-flex items-center gap-1 rounded bg-[#2F4BFF]/10 px-1.5 py-0.5 font-mono text-[9px] font-medium text-[#2F4BFF]">
              <ShieldCheck size={10} /> RBAC · JWT
            </span>
          </div>
        </div>

        {/* KPI row */}
        <div className="grid grid-cols-3 gap-2">
          {[
            { label: 'Vouchers', val: '1,248', note: 'sample' },
            { label: 'Audit Log', val: 'Tracked', note: 'verified' },
            { label: 'Tests Passed', val: '62 / 62', note: '100% real' },
          ].map((k) => (
            <div
              key={k.label}
              className="rounded-lg border border-[#E4E4DD] bg-[#FAFAF7] px-2.5 py-2"
            >
              <p className="truncate font-mono text-[9px] uppercase tracking-wider text-[#687080]">
                {k.label}
              </p>
              <p className="mt-0.5 font-display text-sm sm:text-base font-semibold text-[#0B0D12]">
                {k.val}
              </p>
              <p
                className={`font-mono text-[8px] uppercase tracking-wider ${
                  k.note === '100% real' ? 'text-[#2F4BFF]' : 'text-[#687080]'
                }`}
              >
                {k.note}
              </p>
            </div>
          ))}
        </div>

        {/* Table + signature */}
        <div className="grid flex-1 grid-cols-1 gap-2.5 sm:grid-cols-[1.5fr_1fr]">
          <div className="flex flex-col gap-1.5 rounded-lg border border-[#E4E4DD] bg-[#FAFAF7] p-2.5">
            <p className="font-mono text-[9px] uppercase tracking-wider text-[#687080]">
              Approval Queue (Sample)
            </p>
            {[
              { id: 'EV-2094', title: 'Travel Claim', status: 'Approved', cls: 'bg-[#2F4BFF]/10 text-[#2F4BFF]' },
              { id: 'EV-2095', title: 'Cloud Invoice', status: 'In Review', cls: 'bg-[#7C3AED]/10 text-[#7C3AED]' },
              { id: 'EV-2096', title: 'Workshop Kit', status: 'Approved', cls: 'bg-[#2F4BFF]/10 text-[#2F4BFF]' },
            ].map((row) => (
              <div
                key={row.id}
                className="flex items-center justify-between gap-2 rounded-md border border-[#E4E4DD] bg-white px-2.5 py-1.5"
              >
                <div className="min-w-0">
                  <p className="truncate text-[11px] font-medium text-[#0B0D12]">{row.title}</p>
                  <p className="font-mono text-[8.5px] text-[#687080]">{row.id}</p>
                </div>
                <span className={`shrink-0 rounded px-1.5 py-0.5 font-mono text-[8.5px] font-medium ${row.cls}`}>
                  {row.status}
                </span>
              </div>
            ))}
          </div>

          <div className="hidden flex-col justify-between rounded-lg border border-[#2F4BFF]/20 bg-[#2F4BFF]/[0.03] p-2.5 sm:flex">
            <div>
              <p className="font-mono text-[9px] uppercase tracking-wider text-[#2F4BFF]">
                Digital Sign-Off
              </p>
              <div className="mt-2 flex h-14 items-center justify-center rounded border border-dashed border-[#2F4BFF]/35 bg-white">
                <svg viewBox="0 0 120 36" className="h-8 w-24 text-[#2F4BFF]" fill="none">
                  <path
                    d="M8 26 C18 8, 28 8, 32 22 C36 32, 48 12, 56 18 C64 24, 72 10, 82 20 C90 28, 102 14, 112 19"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
            </div>
            <div className="mt-2 flex items-center gap-1.5 text-[10px] font-medium text-[#0B0D12]">
              <CheckCircle2 size={12} className="text-[#2F4BFF]" />
              <span>Audit trail recorded</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'stockmind') {
    return (
      <div className="flex h-full w-full flex-col gap-3 rounded-xl border border-[#E4E4DD] bg-white p-3.5 sm:p-4 text-left product-shadow">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E4E4DD] pb-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#E4E4DD]" />
            <span className="h-2 w-2 rounded-full bg-[#CFCFC5]" />
            <span className="h-2 w-2 rounded-full bg-[#7C3AED]/80" />
            <span className="ml-2 font-mono text-[10px] text-[#424856]">
              stock-predictor-o486.vercel.app
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <SampleDataBadge />
            <span className="inline-flex items-center gap-1 rounded bg-[#7C3AED]/10 px-1.5 py-0.5 font-mono text-[9px] font-medium text-[#7C3AED]">
              <TrendingUp size={10} /> ~74% accuracy
            </span>
          </div>
        </div>

        <div className="grid flex-1 grid-cols-1 gap-2.5 sm:grid-cols-[1.55fr_1fr]">
          {/* Chart card */}
          <div className="flex flex-col justify-between rounded-lg border border-[#E4E4DD] bg-[#FAFAF7] p-3">
            <div className="flex items-center justify-between gap-2">
              <div>
                <p className="font-mono text-[9px] uppercase tracking-wider text-[#687080]">
                  10-Day Sequence (Illustrative)
                </p>
                <p className="font-display text-sm font-semibold text-[#0B0D12]">
                  Next-Day Direction Forecast
                </p>
              </div>
              <span className="rounded bg-[#7C3AED]/10 px-1.5 py-0.5 font-mono text-[9.5px] font-semibold text-[#7C3AED]">
                Sample trend
              </span>
            </div>

            <svg viewBox="0 0 260 92" className="mt-2 h-24 w-full" fill="none">
              <defs>
                <linearGradient id="smFillLight" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#7C3AED" stopOpacity="0.18" />
                  <stop offset="100%" stopColor="#7C3AED" stopOpacity="0" />
                </linearGradient>
              </defs>
              {[20, 45, 70].map((y) => (
                <line
                  key={y}
                  x1="0"
                  y1={y}
                  x2="260"
                  y2={y}
                  stroke="#E4E4DD"
                  strokeDasharray="3 4"
                />
              ))}
              <path
                d="M6 72 L34 63 L62 67 L90 50 L118 55 L146 37 L174 42 L202 26 L228 22 L254 14 L254 88 L6 88 Z"
                fill="url(#smFillLight)"
              />
              <path
                d="M6 72 L34 63 L62 67 L90 50 L118 55 L146 37 L174 42 L202 26"
                stroke="#0B0D12"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M202 26 L228 22 L254 14"
                stroke="#7C3AED"
                strokeWidth="2.2"
                strokeDasharray="4 4"
                strokeLinecap="round"
              />
              <circle cx="202" cy="26" r="3.5" fill="#0B0D12" />
              <circle cx="254" cy="14" r="4" fill="#7C3AED" stroke="#FFFFFF" strokeWidth="1.5" />
            </svg>

            <div className="flex justify-between font-mono text-[8.5px] text-[#687080]">
              <span>D-10</span>
              <span>D-6</span>
              <span>D-3</span>
              <span>Today</span>
              <span className="font-semibold text-[#7C3AED]">T+1</span>
            </div>
          </div>

          {/* Sample watchlist */}
          <div className="hidden flex-col gap-1.5 rounded-lg border border-[#E4E4DD] bg-[#FAFAF7] p-2.5 sm:flex">
            <p className="font-mono text-[9px] uppercase tracking-wider text-[#687080]">
              Watchlist (Sample)
            </p>
            {[
              { sym: 'TICKER A', val: '+1.8%', up: true },
              { sym: 'TICKER B', val: '+0.9%', up: true },
              { sym: 'TICKER C', val: '-0.3%', up: false },
              { sym: 'TICKER D', val: '+2.1%', up: true },
            ].map((s) => (
              <div
                key={s.sym}
                className="flex items-center justify-between rounded border border-[#E4E4DD] bg-white px-2 py-1.5"
              >
                <span className="font-mono text-[10px] font-medium text-[#0B0D12]">{s.sym}</span>
                <span
                  className={`font-mono text-[9.5px] font-semibold ${
                    s.up ? 'text-[#2F4BFF]' : 'text-[#687080]'
                  }`}
                >
                  {s.val}
                </span>
              </div>
            ))}
            <div className="mt-auto rounded border border-[#7C3AED]/20 bg-[#7C3AED]/8 px-2 py-1 text-center font-mono text-[8.5px] uppercase tracking-wider text-[#7C3AED]">
              Django · ML · JWT
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full w-full flex-col gap-3 rounded-xl border border-[#E4E4DD] bg-white p-3.5 sm:p-4 text-left product-shadow">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E4E4DD] pb-2.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[#E4E4DD]" />
          <span className="h-2 w-2 rounded-full bg-[#CFCFC5]" />
          <span className="h-2 w-2 rounded-full bg-[#2F4BFF]/80" />
          <span className="ml-2 font-mono text-[10px] text-[#424856]">
            dairy-erp-alpha.vercel.app
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <SampleDataBadge />
          <span className="inline-flex items-center gap-1 rounded bg-[#2F4BFF]/10 px-1.5 py-0.5 font-mono text-[9px] font-medium text-[#2F4BFF]">
            Spring Boot ERP
          </span>
        </div>
      </div>

      {/* KPI row */}
      <div className="grid grid-cols-3 gap-2">
        {[
          { label: 'Daily Log', val: 'Sample', icon: Milk },
          { label: 'Ledgers', val: 'Accounts', icon: Users },
          { label: 'Billing', val: 'Automated', icon: FileText },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.label}
              className="rounded-lg border border-[#E4E4DD] bg-[#FAFAF7] px-2.5 py-2"
            >
              <div className="flex items-center justify-between text-[#687080]">
                <span className="truncate font-mono text-[9px] uppercase tracking-wider">
                  {item.label}
                </span>
                <Icon size={10} className="shrink-0 text-[#2F4BFF]" />
              </div>
              <p className="mt-0.5 font-display text-sm sm:text-base font-semibold text-[#0B0D12]">
                {item.val}
              </p>
            </div>
          );
        })}
      </div>

      {/* Yield bar chart + module list */}
      <div className="grid flex-1 grid-cols-1 gap-2.5 sm:grid-cols-[1.45fr_1fr]">
        <div className="flex flex-col justify-between rounded-lg border border-[#E4E4DD] bg-[#FAFAF7] p-2.5">
          <div className="flex items-center justify-between gap-2">
            <p className="font-mono text-[9px] uppercase tracking-wider text-[#687080]">
              Yield Chart (Sample Bars)
            </p>
            <div className="flex items-center gap-2 font-mono text-[8.5px] text-[#687080]">
              <span className="inline-flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-[#2F4BFF]" /> AM
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-[#7C3AED]" /> PM
              </span>
            </div>
          </div>
          <div className="relative mt-2 flex min-h-[104px] flex-1 items-end justify-between gap-2 px-1 pb-0.5">
            <div className="pointer-events-none absolute inset-x-0 bottom-5 top-1 flex flex-col justify-between">
              <span className="w-full border-t border-dashed border-[#E4E4DD]" />
              <span className="w-full border-t border-dashed border-[#E4E4DD]" />
            </div>
            {[
              { day: 'M', am: 68, pm: 52 },
              { day: 'T', am: 82, pm: 64 },
              { day: 'W', am: 58, pm: 48 },
              { day: 'T', am: 90, pm: 72 },
              { day: 'F', am: 76, pm: 60 },
              { day: 'S', am: 94, pm: 78 },
              { day: 'S', am: 84, pm: 66 },
            ].map((bar, idx) => (
              <div
                key={idx}
                className="relative z-10 flex h-full flex-1 flex-col items-center justify-end gap-1"
              >
                <div className="flex w-full flex-1 items-end justify-center gap-0.5">
                  <div
                    className="w-1/2 rounded-t bg-[#2F4BFF]"
                    style={{ height: `${bar.am}%` }}
                  />
                  <div
                    className="w-1/2 rounded-t bg-[#7C3AED]/70"
                    style={{ height: `${bar.pm}%` }}
                  />
                </div>
                <span className="font-mono text-[8px] text-[#687080]">{bar.day}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="hidden flex-col gap-1.5 rounded-lg border border-[#E4E4DD] bg-[#FAFAF7] p-2.5 sm:flex">
          <div className="flex items-center gap-1.5 text-[#0B0D12]">
            <Package size={11} className="text-[#2F4BFF]" />
            <p className="font-mono text-[9px] uppercase tracking-wider">Core Modules</p>
          </div>
          {['Milk Collection', 'Customer Ledger', 'Auto Billing', 'Inventory Reports'].map((m) => (
            <div
              key={m}
              className="flex items-center justify-between rounded border border-[#E4E4DD] bg-white px-2 py-1 text-[10px] font-medium text-[#0B0D12]"
            >
              <span>{m}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#2F4BFF]" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
