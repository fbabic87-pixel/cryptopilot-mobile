import { useRouter } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { markets } from "../../src/data/markets";
import { colors } from "../../src/theme";

const money = (value: number) => "$" + value.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 4 });

export default function MarketsScreen() {
  const router = useRouter();
  return (
    <ScrollView style={s.page} contentContainerStyle={s.content}>
      <Text style={s.eyebrow}>EXPLORE</Text><Text style={s.title}>Markets</Text>
      <Text style={s.subtitle}>Demo assets and sample prices</Text>
      {markets.map((market) => (
        <Pressable key={market.id} style={s.card} onPress={() => router.push({ pathname: "/(tabs)/trade", params: { symbol: market.symbol } })}>
          <View style={[s.coin, { backgroundColor: market.color }]}><Text style={s.coinText}>{market.symbol.slice(0, 1)}</Text></View>
          <View style={{ flex: 1 }}><Text style={s.name}>{market.name}</Text><Text style={s.symbol}>{market.symbol}</Text></View>
          <View style={{ alignItems: "flex-end" }}><Text style={s.price}>{money(market.price)}</Text><Text style={{ color: market.change24h >= 0 ? colors.green : colors.red, marginTop: 5, fontSize: 12 }}>{market.change24h > 0 ? "+" : ""}{market.change24h.toFixed(2)}%</Text></View>
        </Pressable>
      ))}
      <Text style={s.note}>Prices are illustrative fixtures for paper trading, not live market data.</Text>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  page: { flex: 1, backgroundColor: colors.background }, content: { padding: 20, paddingTop: 58, paddingBottom: 35 },
  eyebrow: { color: colors.accent, fontSize: 10, fontWeight: "800", letterSpacing: 2 }, title: { color: colors.text, fontSize: 28, fontWeight: "800", marginTop: 5 },
  subtitle: { color: colors.muted, marginTop: 6, marginBottom: 22, fontSize: 13 },
  card: { backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border, borderRadius: 16, padding: 15, marginBottom: 10, flexDirection: "row", alignItems: "center", gap: 12 },
  coin: { width: 42, height: 42, borderRadius: 21, alignItems: "center", justifyContent: "center" }, coinText: { color: "#111827", fontWeight: "900", fontSize: 18 },
  name: { color: colors.text, fontWeight: "700", fontSize: 14 }, symbol: { color: colors.muted, marginTop: 4, fontSize: 12 }, price: { color: colors.text, fontWeight: "700" },
  note: { color: colors.muted, fontSize: 11, lineHeight: 17, textAlign: "center", marginTop: 20 }
});
