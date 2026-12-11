export type Market = {
  id: string;
  symbol: string;
  name: string;
  price: number;
  change24h: number;
  color: string;
};

export const markets: Market[] = [
  { id: "bitcoin", symbol: "BTC", name: "Bitcoin", price: 67420, change24h: 2.45, color: "#F7931A" },
  { id: "ethereum", symbol: "ETH", name: "Ethereum", price: 3520, change24h: 1.82, color: "#8B9CFF" },
  { id: "solana", symbol: "SOL", name: "Solana", price: 148.6, change24h: -1.24, color: "#9B8CFF" },
  { id: "ripple", symbol: "XRP", name: "XRP", price: 0.624, change24h: 0.76, color: "#AAB4C8" },
  { id: "cardano", symbol: "ADA", name: "Cardano", price: 0.462, change24h: -0.58, color: "#3975E8" },
  { id: "dogecoin", symbol: "DOGE", name: "Dogecoin", price: 0.164, change24h: 3.12, color: "#C2A633" }
];

// Static demo fixtures only. These are not live market prices.
