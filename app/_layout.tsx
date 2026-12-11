import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { PaperTradingProvider } from "../src/store";

export default function RootLayout() {
  return (
    <PaperTradingProvider>
      <StatusBar style="light" />
      <Stack screenOptions={{ headerShown: false }} />
    </PaperTradingProvider>
  );
}
