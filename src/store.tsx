import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { markets } from "./data/markets";

export type Holding = { symbol: string; quantity: number; averagePrice: number };
export type Order = { id: string; symbol: string; side: "BUY" | "SELL"; quantity: number; price: number; total: number; createdAt: string };
type State = { cash: number; holdings: Holding[]; orders: Order[] };
type TradeResult = { ok: boolean; message: string };

type Store = State & {
  ready: boolean;
  totalValue: number;
  profitLoss: number;
  buy: (symbol: string, amount: number) => TradeResult;
  sell: (symbol: string, quantity: number) => TradeResult;
  reset: () => void;
};

const INITIAL: State = { cash: 10000, holdings: [], orders: [] };
const STORAGE_KEY = "cryptopilot.paper.v1";
const StoreContext = createContext<Store | null>(null);

export function PaperTradingProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<State>(INITIAL);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then((raw) => {
        if (raw) {
          const parsed = JSON.parse(raw) as State;
          if (typeof parsed.cash === "number" && Array.isArray(parsed.holdings) && Array.isArray(parsed.orders)) setState(parsed);
        }
      })
      .catch(() => undefined)
      .finally(() => setReady(true));
  }, []);

  useEffect(() => {
    if (ready) AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(state)).catch(() => undefined);
  }, [state, ready]);

  const buy = (symbol: string, amount: number): TradeResult => {
    const market = markets.find((item) => item.symbol === symbol);
    if (!market || !Number.isFinite(amount) || amount <= 0) return { ok: false, message: "Enter a valid purchase amount." };
    if (amount > state.cash) return { ok: false, message: "Not enough virtual cash for this order." };
    const quantity = amount / market.price;
    const existing = state.holdings.find((item) => item.symbol === symbol);
    const oldQuantity = existing?.quantity ?? 0;
    const nextQuantity = oldQuantity + quantity;
    const averagePrice = existing ? ((oldQuantity * existing.averagePrice) + amount) / nextQuantity : market.price;
    const holding: Holding = { symbol, quantity: nextQuantity, averagePrice };
    const holdings = existing
      ? state.holdings.map((item) => item.symbol === symbol ? holding : item)
      : [...state.holdings, holding];
    const order: Order = { id: String(Date.now()), symbol, side: "BUY", quantity, price: market.price, total: amount, createdAt: new Date().toISOString() };
    setState((current) => ({ ...current, cash: current.cash - amount, holdings, orders: [order, ...current.orders] }));
    return { ok: true, message: "Paper buy order completed." };
  };

  const sell = (symbol: string, quantity: number): TradeResult => {
    const market = markets.find((item) => item.symbol === symbol);
    const holding = state.holdings.find((item) => item.symbol === symbol);
    if (!market || !Number.isFinite(quantity) || quantity <= 0) return { ok: false, message: "Enter a valid quantity." };
    if (!holding || quantity > holding.quantity) return { ok: false, message: "You don't have enough of this asset to sell." };
    const total = quantity * market.price;
    const remaining = holding.quantity - quantity;
    const holdings = remaining < 1e-10
      ? state.holdings.filter((item) => item.symbol !== symbol)
      : state.holdings.map((item) => item.symbol === symbol ? { ...item, quantity: remaining } : item);
    const order: Order = { id: String(Date.now()), symbol, side: "SELL", quantity, price: market.price, total, createdAt: new Date().toISOString() };
    setState((current) => ({ ...current, cash: current.cash + total, holdings, orders: [order, ...current.orders] }));
    return { ok: true, message: "Paper sell order completed." };
  };

  const totalValue = state.cash + state.holdings.reduce((sum, holding) => {
    const market = markets.find((item) => item.symbol === holding.symbol);
    return sum + holding.quantity * (market?.price ?? holding.averagePrice);
  }, 0);
  const value = useMemo<Store>(() => ({
    ...state,
    ready,
    totalValue,
    profitLoss: totalValue - INITIAL.cash,
    buy,
    sell,
    reset: () => setState(INITIAL)
  }), [state, ready, totalValue]);

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function usePaperTrading() {
  const value = useContext(StoreContext);
  if (!value) throw new Error("usePaperTrading must be used inside PaperTradingProvider");
  return value;
}
