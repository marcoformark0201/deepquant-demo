"use client";

import {
  Area,
  AreaChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const pnlData = [
  { time: "09:00", pnl: 1800 },
  { time: "10:00", pnl: 4200 },
  { time: "11:00", pnl: 3100 },
  { time: "12:00", pnl: 6800 },
  { time: "13:00", pnl: 9100 },
  { time: "14:00", pnl: 7600 },
  { time: "15:00", pnl: 10400 },
  { time: "16:00", pnl: 8800 },
  { time: "17:00", pnl: 12400 },
  { time: "18:00", pnl: 13850 },
  { time: "19:00", pnl: 15200 },
  { time: "20:00", pnl: 17050 },
];

const positions = [
  {
    pair: "ETH/USDT",
    side: "Long",
    size: "124.5k",
    entry: "2,468.20",
    mark: "2,531.74",
    pnl: "+$7,982",
    pnlPct: "+4.2%",
    status: "Profit",
  },
  {
    pair: "BTC/USDT",
    side: "Short",
    size: "210.2k",
    entry: "43,210.50",
    mark: "43,884.12",
    pnl: "-$1,240",
    pnlPct: "-1.1%",
    status: "Drawdown",
  },
];

const whaleEvents = [
  {
    time: "19:40:12",
    action: "3,200 BTC moved",
    venue: "Kraken → Cold Wallet",
    impact: "Liquidity drain detected",
  },
  {
    time: "19:37:44",
    action: "18,900 ETH accumulated",
    venue: "L2 bridge inflow",
    impact: "Arb spread widening",
  },
  {
    time: "19:34:08",
    action: "210M USDT minted",
    venue: "Treasury hot wallet",
    impact: "Stable reserve surge",
  },
  {
    time: "19:31:55",
    action: "1,240 BTC sold",
    venue: "Binance spot",
    impact: "Order book compression",
  },
  {
    time: "19:28:19",
    action: "9,800 ETH staked",
    venue: "Validator pool",
    impact: "Supply locked",
  },
  {
    time: "19:24:03",
    action: "87M USDC rotated",
    venue: "Coinbase Prime",
    impact: "Cross-venue pressure",
  },
];

const whaleFeed = [...whaleEvents, ...whaleEvents];

export default function Home() {
  return (
    <div className="min-h-screen bg-[#05060b] text-slate-100">
      <div className="relative isolate overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(1200px_600px_at_20%_0%,rgba(59,247,255,0.12),transparent_70%),radial-gradient(900px_500px_at_80%_10%,rgba(217,70,239,0.16),transparent_70%),linear-gradient(180deg,#05060b_0%,#070b16_55%,#05060b_100%)]" />
        <div className="absolute inset-0 opacity-20 bg-[linear-gradient(90deg,rgba(148,163,184,0.22)_1px,transparent_1px),linear-gradient(0deg,rgba(148,163,184,0.22)_1px,transparent_1px)] bg-[size:48px_48px]" />
        <div className="absolute -top-40 left-1/2 h-72 w-[42rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(59,247,255,0.35),transparent_65%)] blur-3xl" />

        <main className="relative mx-auto flex min-h-screen max-w-6xl flex-col px-6 py-12">
          <header className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="space-y-5">
              <div className="inline-flex items-center gap-3 rounded-full border border-cyan-400/40 bg-cyan-400/10 px-4 py-2 text-[11px] uppercase tracking-[0.35em] text-cyan-200/80">
                <span className="h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_12px_rgba(59,247,255,0.8)] animate-pulse" />
                Quantum Live
              </div>
              <div className="space-y-3">
                <h1 className="font-display text-4xl leading-tight text-white text-glow md:text-5xl">
                  DeepQuant
                </h1>
                <p className="max-w-xl text-sm text-slate-300 md:text-base">
                  AI-powered crypto arbitrage control room. Track real-time
                  performance, active positions, and whale-scale movements in
                  one neon-lit grid.
                </p>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {[
                { label: "24h Net PnL", value: "+$128,420", tone: "text-emerald-300" },
                { label: "Win Rate", value: "71.8%", tone: "text-cyan-300" },
                { label: "Active Routes", value: "14", tone: "text-fuchsia-300" },
                { label: "Latency", value: "112ms", tone: "text-lime-200" },
              ].map((stat, index) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur border-glow animate-[rise_0.8s_ease-out]"
                  style={{ animationDelay: `${index * 120}ms` }}
                >
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                    {stat.label}
                  </p>
                  <p className={`mt-2 text-lg font-semibold ${stat.tone}`}>
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>
          </header>

          <section className="mt-10 grid gap-6 lg:grid-cols-[1.7fr_1fr]">
            <div className="space-y-6">
              <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur border-glow animate-[rise_0.9s_ease-out]">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.25em] text-cyan-200/70">
                      Real-time PnL
                    </p>
                    <div className="mt-2 flex items-baseline gap-3">
                      <h2 className="font-display text-3xl text-white">
                        +$17,050
                      </h2>
                      <span className="rounded-full border border-emerald-400/40 bg-emerald-400/10 px-3 py-1 text-xs text-emerald-200">
                        +8.3% session
                      </span>
                    </div>
                  </div>
                  <div className="text-xs text-slate-300">
                    <div className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                      Live sync • 120ms
                    </div>
                    <p className="mt-1 text-slate-400">
                      Updated 20:00 UTC
                    </p>
                  </div>
                </div>

                <div className="mt-6 h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={pnlData} margin={{ left: 0, right: 16 }}>
                      <defs>
                        <linearGradient id="pnlGlow" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#38f2ff" stopOpacity={0.6} />
                          <stop offset="100%" stopColor="#38f2ff" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <XAxis
                        dataKey="time"
                        tick={{ fill: "#94a3b8", fontSize: 12 }}
                        tickLine={false}
                        axisLine={false}
                      />
                      <YAxis
                        tick={{ fill: "#94a3b8", fontSize: 12 }}
                        tickLine={false}
                        axisLine={false}
                        width={48}
                        tickFormatter={(value) => `$${Math.round(value / 1000)}k`}
                      />
                      <Tooltip
                        contentStyle={{
                          background: "rgba(8, 12, 22, 0.92)",
                          border: "1px solid rgba(148, 163, 184, 0.25)",
                          borderRadius: 12,
                          color: "#e2e8f0",
                        }}
                        cursor={{ stroke: "rgba(148,163,184,0.3)" }}
                        formatter={(value) => [
                          `$${Number(value).toLocaleString()}`,
                          "PnL",
                        ]}
                        labelFormatter={(label) => `Time ${label}`}
                      />
                      <Area
                        type="monotone"
                        dataKey="pnl"
                        stroke="#38f2ff"
                        strokeWidth={2}
                        fill="url(#pnlGlow)"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur border-glow animate-[rise_0.9s_ease-out]">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-[0.25em] text-fuchsia-200/70">
                      Active Positions
                    </p>
                    <h3 className="mt-2 font-display text-2xl text-white">
                      Live Arb Legs
                    </h3>
                  </div>
                  <span className="rounded-full border border-cyan-400/40 bg-cyan-400/10 px-3 py-1 text-xs text-cyan-100">
                    2 positions
                  </span>
                </div>

                <div className="mt-6 overflow-x-auto">
                  <table className="w-full min-w-[520px] text-sm">
                    <thead>
                      <tr className="text-left text-xs uppercase tracking-[0.2em] text-slate-400">
                        <th className="pb-3">Pair</th>
                        <th className="pb-3">Side</th>
                        <th className="pb-3">Size</th>
                        <th className="pb-3">Entry</th>
                        <th className="pb-3">Mark</th>
                        <th className="pb-3">PnL</th>
                        <th className="pb-3 text-right">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {positions.map((position) => {
                        const isProfit = position.status === "Profit";
                        return (
                          <tr key={position.pair} className="text-slate-200">
                            <td className="py-4 font-semibold text-cyan-200">
                              {position.pair}
                            </td>
                            <td className="py-4">{position.side}</td>
                            <td className="py-4">{position.size}</td>
                            <td className="py-4">${position.entry}</td>
                            <td className="py-4">${position.mark}</td>
                            <td
                              className={`py-4 font-semibold ${
                                isProfit ? "text-emerald-300" : "text-rose-300"
                              }`}
                            >
                              {position.pnl}{" "}
                              <span className="text-xs text-slate-400">
                                {position.pnlPct}
                              </span>
                            </td>
                            <td className="py-4 text-right">
                              <span
                                className={`rounded-full border px-3 py-1 text-xs uppercase tracking-[0.2em] ${
                                  isProfit
                                    ? "border-emerald-400/40 bg-emerald-400/10 text-emerald-200"
                                    : "border-rose-400/40 bg-rose-400/10 text-rose-200"
                                }`}
                              >
                                {position.status}
                              </span>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur border-glow animate-[rise_1s_ease-out]">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-[0.25em] text-lime-200/70">
                      Whale Monitor
                    </p>
                    <h3 className="mt-2 font-display text-2xl text-white">
                      Large-Cap Flow
                    </h3>
                  </div>
                  <span className="rounded-full border border-lime-400/40 bg-lime-400/10 px-3 py-1 text-xs text-lime-200">
                    Auto-scrolling
                  </span>
                </div>

                <div className="relative mt-6 h-80 overflow-hidden rounded-2xl border border-white/5 bg-[#070b16]/70">
                  <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(180deg,rgba(5,6,11,1)_0%,rgba(5,6,11,0)_15%,rgba(5,6,11,0)_85%,rgba(5,6,11,1)_100%)]" />
                  <div className="h-full space-y-3 px-4 py-4 animate-[scroll_18s_linear_infinite]">
                    {whaleFeed.map((event, index) => (
                      <div
                        key={`${event.time}-${index}`}
                        className="rounded-2xl border border-white/10 bg-white/5 p-4"
                      >
                        <div className="flex items-center justify-between text-xs text-slate-400">
                          <span>{event.time} UTC</span>
                          <span className="text-cyan-200">{event.venue}</span>
                        </div>
                        <p className="mt-2 text-sm font-semibold text-white">
                          {event.action}
                        </p>
                        <p className="mt-1 text-xs text-slate-400">
                          {event.impact}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-4 rounded-2xl border border-white/10 bg-white/5 p-4 text-xs text-slate-300">
                  <div className="flex items-center justify-between">
                    <span>Alert density</span>
                    <span className="font-semibold text-cyan-200">High</span>
                  </div>
                  <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white/5">
                    <div className="h-full w-[72%] bg-gradient-to-r from-cyan-400 via-fuchsia-400 to-lime-300 animate-[glow_3s_ease-in-out_infinite]" />
                  </div>
                </div>
              </div>

              <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur border-glow animate-[rise_1s_ease-out]">
                <p className="text-xs uppercase tracking-[0.25em] text-cyan-200/70">
                  Risk Engine
                </p>
                <h3 className="mt-2 font-display text-2xl text-white">
                  Exposure Mesh
                </h3>
                <div className="mt-4 grid gap-3">
                  {[
                    { label: "Net Exposure", value: "Neutral", tone: "text-cyan-200" },
                    { label: "Max Drawdown", value: "1.4%", tone: "text-emerald-300" },
                    { label: "Hedge Ratio", value: "0.82", tone: "text-fuchsia-300" },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm"
                    >
                      <span className="text-slate-300">{item.label}</span>
                      <span className={`font-semibold ${item.tone}`}>
                        {item.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
