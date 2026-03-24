import React from "react";
import { View, Text, FlatList, StyleSheet, Pressable } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { Ionicons } from '@expo/vector-icons';
import { useFavoritos } from "@/context/FavoritosContext";
import CardFavorito from "@/components/ui/CardFavorito";

export default function Favoritos() {
  const { favoritos } = useFavoritos();
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>

      {/* HEADER */}
      <View style={styles.header}>
        <Pressable onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={26} color="#fff" />
        </Pressable>

        <Text style={styles.title}>Favoritos</Text>

        <View style={{ width: 26 }} />
      </View>

      {/* LISTA */}
      {!favoritos || favoritos.length === 0 ? (
        <Text style={styles.empty}>Nenhum anime favorito ainda 😢</Text>
      ) : (
        <FlatList
          data={favoritos}
          keyExtractor={(item) => item?.mal_id?.toString()}
          renderItem={({ item }) => <CardFavorito anime={item} />}
          numColumns={2}
          columnWrapperStyle={styles.row}
          contentContainerStyle={styles.list}
        />
      )}

    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, padding: 10, backgroundColor: "#09090F" },
  row: { justifyContent: "space-between", marginBottom: 15 },
  list: { paddingBottom: 40 },
  empty: { color: "#A0A0A0", fontSize: 18, textAlign: "center", marginTop: 50 },
});