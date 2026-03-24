import { View, Pressable, Text, FlatList, ActivityIndicator, StyleSheet } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import api from "@/services/api";
import { Ionicons } from "@expo/vector-icons";
import CardGenere from "@/components/ui/CardGenere"; 

export default function AnimeGenere() {
  const { genreId, name } = useLocalSearchParams();
  const genre = Array.isArray(genreId) ? genreId[0] : genreId;
  const router = useRouter();

  const [animes, setAnimes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
  console.log("Params recebidos:", { genreId, genre, name });

  if (!genre) {
    setLoading(false);
    return;
  }

  loadByGenre();
}, [genre]);

  const loadByGenre = async () => {
  try {
    setLoading(true);

    const response = await api.get(
    `anime?genres=${genre}&sfw=true`
    );
    setAnimes(response.data.data || []);
  } catch (err) {
    console.log("Erro ao carregar por género:", err);
    setAnimes([]);
  } finally {
    setLoading(false);
  }
};
  const renderItem = ({ item }) => (
    <CardGenere
      imageUrl={item.images?.jpg?.large_image_url}
      title={item.title}
      score={item.score ? item.score.toFixed(1) : "N/A"}
      onPress={() =>
        router.push({
          pathname: "/AnimeDetails",
          params: { animeId: item.mal_id.toString() }
        })
      }
    />
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={26} color="#fff" />
        </Pressable>
      </View>
      {loading ? (
        <ActivityIndicator size="large" color="#00BFFF" style={styles.loader} />
      ) : animes.length === 0 ? (
        <Text style={styles.empty}>Nenhum anime encontrado neste género</Text>
      ) : (
        <FlatList
          data={animes} // ← corrigido: usa animes, não results!
          renderItem={renderItem}
          keyExtractor={(item) => item.mal_id.toString()}
          numColumns={2}
          columnWrapperStyle={styles.row}
          contentContainerStyle={styles.list}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10, backgroundColor: "#09090F" },
  title: { color: "#fff", fontSize: 22, fontWeight: "bold", marginBottom: 15, textAlign: "center" },
  loader: { marginTop: 50 },
  empty: { color: "#A0A0A0", fontSize: 18, textAlign: "center", marginTop: 50 },
  row: { justifyContent: "space-between", marginBottom: 15 },
  list: { paddingBottom: 40 }, row: { justifyContent: "space-between", marginBottom: 15 },
  header: {padding:20,}
});