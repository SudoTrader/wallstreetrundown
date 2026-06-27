import Header from "@/components/Header";
import MarketTicker from "@/components/MarketTicker";
async function getMarketData() {
  const res = await fetch("http://localhost:3000/api/market", {
    cache: "no-store",
  });

  return res.json();
}
const marketData = [
  { label: "S&P Futures", value: "+0.42%", tone: "up" },
  { label: "Nasdaq Futures", value: "+0.71%", tone: "up" },
  { label: "Dow Futures", value: "+0.19%", tone: "up" },
  { label: "VIX", value: "15.42", tone: "neutral" },
];

const heatBoard = [
  { ticker: "NVDA", score: 98, reason: "AI infrastructure leadership" },
  { ticker: "MU", score: 96, reason: "Memory demand momentum" },
  { ticker: "PLTR", score: 94, reason: "Retail + AI software strength" },
  { ticker: "TSLA", score: 91, reason: "Options activity + retail buzz" },
  { ticker: "VRT", score: 90, reason: "Power/cooling AI theme" },
];

const sectors = [
  "AI Infrastructure",
  "Memory Semiconductors",
  "Power & Grid",
  "Robotics",
  "Cybersecurity",
];

export default async function Home() {
  const marketResponse = await getMarketData();
  const liveMarketData = marketResponse.data;
  return (
  <>
    <Header />
    <MarketTicker data={liveMarketData} />

    <main className="min-h-screen bg-[#05070f] text-white">
      <section className="mx-auto max-w-7xl px-6 py-8">
        <header className="mb-10 flex flex-col gap-4 border-b border-white/10 pb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-blue-400">
              WSR Command Center
            </p>
            <h1 className="mt-3 text-4xl font-bold tracking-tight md:text-6xl">
              The Wall Street Rundown
            </h1>
            <p className="mt-3 text-lg text-slate-400">
              Know First. Know Why.
            </p>
          </div>

          <div className="rounded-2xl border border-emerald-400/30 bg-emerald-400/10 px-5 py-3 text-sm text-emerald-300">
            Market Status: Pre-Market
          </div>
        </header>

        <div className="grid gap-5 md:grid-cols-4">
          {liveMarketData.map((item: any) => (
  <div
    key={item.symbol}
    className="rounded-2xl border border-white/10 bg-white/[0.04] p-5"
  >
    <p className="text-sm text-slate-400">{item.symbol}</p>
    <p className="mt-2 text-2xl font-bold text-white">
      ${item.price}
    </p>
    <p
      className={`mt-1 text-sm ${
        item.percentChange >= 0 ? "text-emerald-400" : "text-red-400"
      }`}
    >
      {item.percentChange.toFixed(2)}%
    </p>
  </div>
))}
        </div>

        <section className="mt-6 rounded-3xl border border-blue-400/20 bg-blue-400/10 p-6">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-300">
            Morning Intelligence Brief
          </p>
          <h2 className="mt-3 text-3xl font-bold">
            AI infrastructure remains the dominant market story.
          </h2>
          <p className="mt-4 max-w-3xl text-slate-300">
            Retail attention is concentrated in AI, memory semiconductors,
            power infrastructure, and high-beta momentum names. The key question
            into the open is whether money rotates back into mega-cap tech or
            continues moving into secondary AI beneficiaries.
          </p>
        </section>

        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          <section className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 lg:col-span-2">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-2xl font-bold">🔥 WSR Heat Board</h2>
              <span className="text-sm text-slate-400">v0.1</span>
            </div>

            <div className="space-y-4">
              {heatBoard.map((stock, index) => (
                <div
                  key={stock.ticker}
                  className="rounded-2xl border border-white/10 bg-black/20 p-4"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-slate-500">#{index + 1}</p>
                      <h3 className="text-2xl font-bold">{stock.ticker}</h3>
                      <p className="text-sm text-slate-400">{stock.reason}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-slate-400">Heat Score</p>
                      <p className="text-3xl font-bold text-emerald-400">
                        {stock.score}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full bg-emerald-400"
                      style={{ width: `${stock.score}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-6">
            <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6">
              <h2 className="text-2xl font-bold">📈 Sector Rotation</h2>
              <div className="mt-5 space-y-3">
                {sectors.map((sector) => (
                  <div
                    key={sector}
                    className="flex items-center justify-between rounded-xl bg-black/20 px-4 py-3"
                  >
                    <span>{sector}</span>
                    <span className="text-emerald-400">↑</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6">
              <h2 className="text-2xl font-bold">💰 Options Radar</h2>
              <p className="mt-4 text-slate-400">
                Heavy call activity remains concentrated in AI, semiconductors,
                and retail momentum names.
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6">
              <h2 className="text-2xl font-bold">📅 Catalysts</h2>
              <ul className="mt-4 space-y-3 text-slate-300">
                <li>• Fed speakers</li>
                <li>• Inflation data</li>
                <li>• Semiconductor earnings</li>
                <li>• AI infrastructure guidance</li>
              </ul>
            </div>
          </section>
        </div>
      </section>
 </main>
</>
);
}