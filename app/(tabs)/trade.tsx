import { useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { Alert, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { markets } from "../../src/data/markets";
import { usePaperTrading } from "../../src/store";
import { colors } from "../../src/theme";

const money = (value: number) => "$" + value.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export default function TradeScreen() {
  const params = useLocalSearchParams<{ symbol?: string }>();
  const [symbol, setSymbol] = useState(params.symbol && markets.some((m) => m.symbol === params.symbol) ? params.symbol : "BTC");
  const [side, setSide] = useState<"BUY" | "SELL">("BUY");
  const [amount, setAmount] = useState("100");
  const { cash, holdings, buy, sell } = usePaperTrading();
  const market = markets.find((item) => item.symbol === symbol) ?? markets[0];
  const numericAmount = Number(amount);
  const estimatedQuantity = side === "BUY" ? numericAmount / market.price : numericAmount;
  const estimatedTotal = estimatedQuantity * market.price;
  const owned = holdings.find((item) => item.symbol === symbol)?.quantity ?? 0;

  const submit = () => {
    const result = side === "BUY" ? buy(symbol, numericAmount) : sell(symbol, numericAmount);
    Alert.alert(result.ok ? "Order complete" : "Order not placed", result.message);
    if (result.ok) setAmount(side === "BUY" ? "100" : "");
  };

  return (
    <ScrollView style={s.page} contentContainerStyle={s.content} keyboardShouldPersistTaps="handled">
      <Text style={s.eyebrow}>PAPER EXECUTION</Text><Text style={s.title}>Trade</Text>
      <View style={s.switch}><Pressable onPress={() => setSide("BUY")} style={[s.switchItem, side === "BUY" && s.switchActive]}><Text style={[s.switchText, side === "BUY" && s.switchTextActive]}>Buy</Text></Pressable><Pressable onPress={() => setSide("SELL")} style={[s.switchItem, side === "SELL" && s.switchSell]}><Text style={[s.switchText, side === "SELL" && s.switchTextActive]}>Sell</Text></Pressable></View>
      <Text style={s.label}>Choose asset</Text>
      <View style={s.coins}>{markets.map((item) => <Pressable key={item.id} onPress={() => setSymbol(item.symbol)} style={[s.coinChoice, symbol === item.symbol && s.coinSelected]}><Text style={[s.coinText, symbol === item.symbol && s.coinTextSelected]}>{item.symbol}</Text></Pressable>)}</View>
      <View style={s.priceCard}><Text style={s.muted}>{market.name} · Demo price</Text><Text style={s.price}>{money(market.price)}</Text><Text style={s.muted}>You own {owned.toFixed(6)} {symbol}</Text></View>
      <Text style={s.label}>{side === "BUY" ? "Spend amount (USD)" : "Quantity to sell (" + symbol + ")"}</Text>
      <TextInput value={amount} onChangeText={setAmount} keyboardType="decimal-pad" placeholder={side === "BUY" ? "100" : "0.01"} placeholderTextColor={colors.muted} style={s.input} />
      <View style={s.summary}><View style={s.summaryRow}><Text style={s.muted}>Estimated quantity</Text><Text style={s.summaryValue}>{Number.isFinite(estimatedQuantity) && estimatedQuantity > 0 ? estimatedQuantity.toFixed(8) + " " + symbol : "—"}</Text></View><View style={s.summaryRow}><Text style={s.muted}>Estimated total</Text><Text style={s.summaryValue}>{Number.isFinite(estimatedTotal) ? money(estimatedTotal) : "—"}</Text></View><View style={s.summaryRow}><Text style={s.muted}>Available virtual cash</Text><Text style={s.summaryValue}>{money(cash)}</Text></View></View>
      <Pressable onPress={submit} style={[s.button, side === "SELL" && s.sellButton]}><Text style={s.buttonText}>{side === "BUY" ? "Confirm paper buy" : "Confirm paper sell"}</Text></Pressable>
      <Text style={s.disclaimer}>This is a simulation using fixed demo prices. No real cryptocurrency is bought or sold.</Text>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  page: { flex: 1, backgroundColor: colors.background }, content: { padding: 20, paddingTop: 58, paddingBottom: 35 },
  eyebrow: { color: colors.accent, fontSize: 10, fontWeight: "800", letterSpacing: 2 }, title: { color: colors.text, fontSize: 28, fontWeight: "800", marginTop: 5, marginBottom: 20 },
  switch: { flexDirection: "row", backgroundColor: colors.surface, borderRadius: 13, padding: 4, marginBottom: 22 }, switchItem: { flex: 1, padding: 12, alignItems: "center", borderRadius: 10 },
  switchActive: { backgroundColor: colors.green }, switchSell: { backgroundColor: colors.red }, switchText: { color: colors.muted, fontWeight: "800" }, switchTextActive: { color: "#08131A" },
  label: { color: colors.text, fontWeight: "700", fontSize: 13, marginBottom: 10 }, coins: { flexDirection: "row", flexWrap: "wrap", gap: 8, marginBottom: 18 },
  coinChoice: { borderWidth: 1, borderColor: colors.border, paddingVertical: 10, paddingHorizontal: 13, borderRadius: 10, backgroundColor: colors.surface },
  coinSelected: { borderColor: colors.accent, backgroundColor: "#25345A" }, coinText: { color: colors.muted, fontWeight: "700" }, coinTextSelected: { color: "white" },
  priceCard: { backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border, padding: 17, borderRadius: 15, marginBottom: 20 },
  muted: { color: colors.muted, fontSize: 12 }, price: { color: colors.text, fontSize: 25, fontWeight: "800", marginVertical: 8 },
  input: { backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border, color: colors.text, borderRadius: 12, padding: 16, fontSize: 18, marginBottom: 16 },
  summary: { backgroundColor: colors.surface, borderRadius: 14, padding: 16, gap: 14 }, summaryRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" }, summaryValue: { color: colors.text, fontWeight: "700", fontSize: 13 },
  button: { backgroundColor: colors.green, borderRadius: 13, padding: 17, alignItems: "center", marginTop: 18 }, sellButton: { backgroundColor: colors.red }, buttonText: { color: "#07131A", fontWeight: "900" },
  disclaimer: { color: colors.muted, textAlign: "center", fontSize: 10, lineHeight: 16, marginTop: 18 }
});
