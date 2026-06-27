type MarketItem = {
  symbol: string;
  price: number;
  percentChange: number;
};

export default function MarketTicker({ data }: { data: MarketItem[] }) {
  return (
    <div className="overflow-hidden border-b border-white/10 bg-black text-white">
      <div className="flex gap-8 whitespace-nowrap px-6 py-3 text-sm">
        {data.map((item) => (
          <span key={item.symbol}>
            <strong>{item.symbol}</strong>{" "}
            <span
              className={
                item.percentChange >= 0 ? "text-emerald-400" : "text-red-400"
              }
            >
              {item.percentChange >= 0 ? "▲" : "▼"}{" "}
              {Math.abs(item.percentChange).toFixed(2)}%
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}