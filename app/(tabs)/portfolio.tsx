import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { usePaperTrading } from "../../src/store";
import { markets } from "../../src/data/markets";
import { colors } from "../../src/theme";

const money = (value: number) => "$" + value.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export default function PortfolioScreen() {
  const { cash, holdings, orders, totalValue, profitLoss, reset } = usePaperTrading();
  return (
    <ScrollView style={s.page} contentContainerStyle={s.content}>
      <Text style={s.eyebrow}>YOUR ACCOUNT</Text><Text style={s.title}>Portfolio</Text>
      <View style={s.hero}><Text style={s.muted}>Total value</Text><Text style={s.total}>{money(totalValue)}</Text><Text style={{ color: profitLoss >= 0 ? colors.green : colors.red, fontWeight: "700", marginTop: 7 }}>{profitLoss >= 0 ? "+" : ""}{money(profitLoss)} all-time P/L</Text></View>
      <View style={s.cash}><Text style={s.muted}>Available cash</Text><Text style={s.amount}>{money(cash)}</Text></View>
      <Text style={s.section}>Holdings</Text>
      {holdings.length === 0 ? <Text style={s.empty}>No holdings yet. Place a paper trade to get started.</Text> : holdings.map((holding) => {
        const market = markets.find((item) => item.symbol === holding.symbol);
        const price = market?.price ?? holding.averagePrice;
        const value = holding.quantity * price;
        const pnl = value - holding.quantity * holding.averagePrice;
        return <View key={holding.symbol} style={s.item}><View style={{ flex: 1 }}><Text style={s.name}>{holding.symbol}</Text><Text style={s.muted}>{holding.quantity.toFixed(6)} units · Avg. {money(holding.averagePrice)}</Text></View><View style={{ alignItems: "flex-end" }}><Text style={s.amount}>{money(value)}</Text><Text style={{ color: pnl >= 0 ? colors.green : colors.red, fontSize: 11, marginTop: 4 }}>{pnl >= 0 ? "+" : ""}{money(pnl)}</Text></View></View>;
      })}
      <Text style={s.section}>Order history</Text>
      {orders.length === 0 ? <Text style={s.empty}>Your completed paper orders will appear here.</Text> : orders.map((order) => <View key={order.id} style={s.item}><View style={{ flex: 1 }}><Text style={s.name}>{order.side} {order.symbol}</Text><Text style={s.muted}>{new Date(order.createdAt).toLocaleString()}</Text><Text style={s.muted}>{order.quantity.toFixed(6)} @ {money(order.price)}</Text></View><Text style={s.amount}>{money(order.total)}</Text></View>)}
      <Pressable style={s.reset} onPress={() => reset()}><Text style={s.resetText}>Reset demo account</Text></Pressable>
      <Text style={s.disclaimer}>Reset restores the $10,000 virtual starting balance and clears all paper orders.</Text>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  page: { flex: 1, backgroundColor: colors.background }, content: { padding: 20, paddingTop: 58, paddingBottom: 35 },
  eyebrow: { color: colors.accent, fontSize: 10, fontWeight: "800", letterSpacing: 2 }, title: { color: colors.text, fontSize: 28, fontWeight: "800", marginTop: 5, marginBottom: 20 },
  hero: { backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border, borderRadius: 18, padding: 19 }, muted: { color: colors.muted, fontSize: 11 },
  total: { color: colors.text, fontSize: 30, fontWeight: "800", marginTop: 7 }, cash: { flexDirection: "row", justifyContent: "space-between", backgroundColor: colors.surfaceAlt, borderRadius: 13, padding: 16, marginTop: 12, alignItems: "center" },
  amount: { color: colors.text, fontWeight: "700", fontSize: 14 }, section: { color: colors.text, fontSize: 18, fontWeight: "800", marginTop: 27, marginBottom: 12 },
  empty: { color: colors.muted, backgroundColor: colors.surface, padding: 16, borderRadius: 12, lineHeight: 19 },
  item: { flexDirection: "row", alignItems: "center", paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: colors.border }, name: { color: colors.text, fontWeight: "800", marginBottom: 5 },
  reset: { backgroundColor: colors.surfaceAlt, borderWidth: 1, borderColor: colors.border, borderRadius: 12, padding: 15, alignItems: "center", marginTop: 28 }, resetText: { color: colors.red, fontWeight: "800" },
  disclaimer: { color: colors.muted, fontSize: 10, textAlign: "center", marginTop: 12, lineHeight: 16 }
});
