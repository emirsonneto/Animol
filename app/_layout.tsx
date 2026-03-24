// (tabs)/index.js
import { Stack } from "expo-router";
import { FavoritosProvider } from "@/context/FavoritosContext";
import { DownloadProvider } from "@/context/DownloadContext";

export default function RootLayout() {
  return (
    <FavoritosProvider>
      <DownloadProvider>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="(tabs)" />      {/* só o layout das tabs */}
          <Stack.Screen name="animeDetails" /> {/* telas fora das tabs */}
        </Stack>
      </DownloadProvider>
    </FavoritosProvider>
  );
}