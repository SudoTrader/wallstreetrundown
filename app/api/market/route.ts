import { NextResponse } from "next/server";

const symbols = ["SPY", "QQQ", "DIA", "IWM", "AAPL", "NVDA", "TSLA"];

export async function GET() {
  const apiKey = process.env.FINNHUB_API_KEY;

  if (!apiKey) {
    return NextResponse.json({ error: "Missing API key" }, { status: 500 });
  }

  const data = await Promise.all(
    symbols.map(async (symbol) => {
      const res = await fetch(
        `https://finnhub.io/api/v1/quote?symbol=${symbol}&token=${apiKey}`,
        { cache: "no-store" }
      );

      const quote = await res.json();

      return {
        symbol,
        price: quote.c ?? 0,
        change: quote.d ?? 0,
        percentChange: quote.dp ?? 0,
      };
    })
  );

  return NextResponse.json({ data });
}