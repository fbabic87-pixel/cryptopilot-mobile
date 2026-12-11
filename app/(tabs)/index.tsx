import { useRouter } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { markets } from "../../src/data/markets";
import { usePaperTrading } from "../../src/store";
import { colors } from "../../src/theme";

const money = (value: number) => "$" + value.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export default function HomeScreen() {
  const router = useRouter();
  const { cash, totalValue, profitLoss, holdings, orders, ready } = usePaperTrading();
  return (
    <ScrollView style={s.page} contentContainerStyle={s.content}>
      <View style={s.header}>
        <View><Text style={s.eyebrow}>PAPER TRADING</Text><Text style={s.title}>CryptoPilot</Text></View>
        <View style={s.demo}><Text style={s.demoText}>DEMO</Text></View>
      </View>
      <View style={s.hero}>
        <Text style={s.muted}>Total account value</Text>
        <Text style={s.balance}>{ready ? money(totalValue) : "Loading..."}</Text>
        <Text style={[s.change, { color: profitLoss >= 0 ? colors.green : colors.red }]}>{profitLoss >= 0 ? "+" : ""}{money(profitLoss)} all-time P/L</Text>
        <View style={s.line} />
        <View style={s.row}><Text style={s.muted}>Available virtual cash</Text><Text style={s.value}>{money(cash)}</Text></View>
      </View>
      <View style={s.actions}>
        <Pressable style={s.primary} onPress={() => router.push("/(tabs)/trade")}><Text style={s.primaryText}>＋  Place a trade</Text></Pressable>
        <Pressable style={s.secondary} onPress={() => router.push("/(tabs)/portfolio")}><Text style={s.secondaryText}>Portfolio</Text></Pressable>
      </View>
      <View style={s.sectionHead}><Text style={s.section}>Markets</Text><Pressable onPress={() => router.push("/(tabs)/markets")}><Text style={s.link}>See all</Text></Pressable></View>
      {markets.slice(0, 4).map((market) => (
        <Pressable key={market.id} style={s.marketRow} onPress={() => router.push({ pathname: "/(tabs)/trade", params: { symbol: market.symbol } })}>
          <View style={[s.coin, { backgroundColor: market.color }]}><Text style={s.coinText}>{market.symbol.slice(0, 1)}</Text></View>
          <View style={{ flex: 1 }}><Text style={s.coinName}>{market.name}</Text><Text style={s.muted}>{market.symbol}</Text></View>
          <View style={{ alignItems: "flex-end" }}><Text style={s.value}>{money(market.price)}</Text><Text style={{ color: market.change24h >= 0 ? colors.green : colors.red, fontSize: 12 }}>{market.change24h > 0 ? "+" : ""}{market.change24h.toFixed(2)}%</Text></View>
        </Pressable>
      ))}
      <View style={s.sectionHead}><Text style={s.section}>Your activity</Text><Text style={s.muted}>{orders.length} orders</Text></View>
      {orders.length === 0 ? <Text style={s.empty}>Your paper trades will appear here.</Text> : orders.slice(0, 3).map((order) => <View key={order.id} style={s.activity}><Text style={s.value}>{order.side} {order.symbol}</Text><Text style={s.muted}>{money(order.total)}</Text></View>)}
      <Text style={s.disclaimer}>Demo prices only · No real funds or exchange orders</Text>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  page: { flex: 1, backgroundColor: colors.background }, content: { padding: 20, paddingTop: 58, paddingBottom: 34 },
  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 22 },
  eyebrow: { color: colors.accent, fontSize: 10, fontWeight: "800", letterSpacing: 2 }, title: { color: colors.text, fontSize: 27, fontWeight: "800", marginTop: 4 },
  demo: { backgroundColor: "#263451", borderRadius: 20, paddingHorizontal: 12, paddingVertical: 7 }, demoText: { color: "#AFC1FF", fontSize: 10, fontWeight: "800", letterSpacing: 1 },
  hero: { backgroundColor: colors.surface, borderColor: colors.border, borderWidth: 1, borderRadius: 22, padding: 20 },
  muted: { color: colors.muted, fontSize: 12 }, balance: { color: colors.text, fontSize: 34, fontWeight: "800", marginTop: 8 },
  change: { fontSize: 13, fontWeight: "700", marginTop: 8 }, line: { height: 1, backgroundColor: colors.border, marginVertical: 18 },
  row: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" }, value: { color: colors.text, fontWeight: "700", fontSize: 14 },
  actions: { flexDirection: "row", gap: 10, marginTop: 14 }, primary: { flex: 1, backgroundColor: colors.accent, borderRadius: 13, padding: 15, alignItems: "center" },
  primaryText: { color: "white", fontWeight: "800" }, secondary: { backgroundColor: colors.surfaceAlt, borderRadius: 13, padding: 15, justifyContent: "center" }, secondaryText: { color: colors.text, fontWeight: "700" },
  sectionHead: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginTop: 28, marginBottom: 12 }, section: { color: colors.text, fontSize: 18, fontWeight: "800" }, link: { color: colors.accent, fontWeight: "700" },
  marketRow: { flexDirection: "row", alignItems: "center", paddingVertical: 13, borderBottomWidth: 1, borderBottomColor: colors.border, gap: 12 },
  coin: { width: 38, height: 38, borderRadius: 19, alignItems: "center", justifyContent: "center" }, coinText: { color: "#111827", fontWeight: "900", fontSize: 17 },
  coinName: { color: colors.text, fontWeight: "700", marginBottom: 4 }, empty: { color: colors.muted, paddingVertical: 14 },
  activity: { flexDirection: "row", justifyContent: "space-between", paddingVertical: 12, borderBottomColor: colors.border, borderBottomWidth: 1 },
  disclaimer: { color: colors.muted, fontSize: 10, textAlign: "center", marginTop: 28 }
});
