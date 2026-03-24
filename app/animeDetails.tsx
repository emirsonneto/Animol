import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  ActivityIndicator,
  FlatList,
  Pressable,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useDownload } from "@/context/DownloadContext";

// Função utilitária para extrair o ID do YouTube
const getYoutubeId = (url) => {
  if (!url) return null;
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
  const match = url.match(regExp);
  return match && match[2].length === 11 ? match[2] : null;
};

export default function AnimeDetails() {
  const router = useRouter();
  const { animeId } = useLocalSearchParams();
  const [anime, setAnime] = useState(null);
  const [episodes, setEpisodes] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addDownload } = useDownload();

  // ID do trailer
  const trailerUrl = anime?.trailer?.url;
  const videoId = getYoutubeId(trailerUrl);

  useEffect(() => {
    const loadData = async () => {
      try {
        // Detalhes do anime
        const animeRes = await fetch(`https://api.jikan.moe/v4/anime/${animeId}`);
        const animeData = await animeRes.json();
        setAnime(animeData.data);

        // Se não for filme, pega episódios
        if (animeData.data.type !== "Movie") {
          const epRes = await fetch(`https://api.jikan.moe/v4/anime/${animeId}/episodes`);
          const epData = await epRes.json();
          setEpisodes(epData.data || []);
        }
      } catch (error) {
        console.error("Erro ao carregar dados:", error);
      } finally {
        setLoading(false);
      }
    };

    if (animeId) loadData();
  }, [animeId]);

  // Tela de carregamento
  if (loading || !anime) {
    return (
      <SafeAreaView style={styles.loading}>
        <ActivityIndicator size="large" color="#00BFFF" />
      </SafeAreaView>
    );
  }

  const isMovie = anime.type === "Movie";

  return (
    <SafeAreaView style={styles.main}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={() => router.replace("/home")}>
          <Ionicons name="arrow-back" size={26} color="#fff" />
        </Pressable>
      </View>

      <FlatList
        data={!isMovie ? episodes : []} // episódios só se não for filme
        keyExtractor={(item) => item.mal_id.toString()}
        contentContainerStyle={{ paddingBottom: 20 }}

        ListHeaderComponent={() => (
          <View>
            <Image
              source={{ uri: anime.images?.jpg?.large_image_url }}
              style={styles.cover}
            />

            <View style={styles.container}>
              <Text style={styles.title}>{anime.title}</Text>
              <Text style={styles.score}>⭐ {anime.score || "N/A"}</Text>
              <Text style={styles.synopsis}>{anime.synopsis}</Text>

              {/* Mostra seção de episódios só se não for filme */}
              {!isMovie && <Text style={styles.sectionTitle}>Episódios</Text>}

              {/* Botão de download para filmes */}
              {isMovie && (
                <Pressable
                  style={styles.download}
                  onPress={() => {
                    addDownload({
                      mal_id: anime.mal_id,
                      title: anime.title,
                      imageUrl: anime.images?.jpg?.large_image_url,
                      score: anime.score,
                      progress: 0,
                    });
                    router.push({
                      pathname: "/download",
                      params: { animeId },
                    });
                  }}
                >
                  <Ionicons name="arrow-down-circle-outline" size={20} color="#fff" />
                  <Text style={styles.btnText}>Baixar Filme</Text>
                </Pressable>
              )}
            </View>
          </View>
        )}

        renderItem={({ item }) => (
          <View style={styles.episodeCard}>
            <Text style={styles.episodeTitle}>
              Episódio {item.mal_id} - {item.title}
            </Text>

            <View style={styles.buttons}>
              {/* Botão ver trailer */}
              <Pressable
                style={styles.watch}
                onPress={() => {
                  if (!videoId) {
                    alert("Trailer não disponível 😢");
                    return;
                  }
                  router.replace({
                    pathname: "/animeTrailers",
                    params: { videoId },
                  });
                }}
              >
                <Ionicons name="play-circle" size={18} color="#fff" />
                <Text style={styles.btnText}>Ver Trailer</Text>
              </Pressable>

              {/* Botão baixar episódio */}
              <Pressable
                style={styles.download}
                onPress={() => {
                  addDownload({
                    mal_id: item.mal_id,
                    title: `${anime.title} - Ep ${item.mal_id}`,
                    imageUrl: anime.images?.jpg?.large_image_url,
                    score: anime.score,
                    progress: 0,
                  });
                  router.push({
                    pathname: "/download",
                    params: { animeId },
                  });
                }}
              >
                <Ionicons name="arrow-down-circle-outline" size={22} color="#fff" />
                <Text style={styles.btnText}>Baixar</Text>
              </Pressable>
            </View>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  main: { flex: 1, backgroundColor: "#09090F" },
  loading: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#09090F" },
  header: { padding: 20, position: "absolute", top: 0, left: 0, zIndex: 10 },
  cover: { width: "100%", height: 350 },
  container: { padding: 20 },
  title: { fontSize: 24, color: "#fff", fontWeight: "bold" },
  score: { color: "#00BFFF", fontSize: 18, marginTop: 5 },
  synopsis: { color: "#A0A0A0", marginTop: 10, lineHeight: 22 },
  sectionTitle: { fontSize: 20, color: "#fff", marginTop: 20, marginBottom: 10 },
  episodeCard: { backgroundColor: "#18181F", marginHorizontal: 20, marginBottom: 10, padding: 15, borderRadius: 12 },
  episodeTitle: { color: "#fff", fontSize: 16 },
  buttons: { flexDirection: "row", gap: 10, marginTop: 10 },
  watch: { flexDirection: "row", alignItems: "center", backgroundColor: "#00BFFF", padding: 8, borderRadius: 8, gap: 5 },
  download: { flexDirection: "row", alignItems: "center", backgroundColor: "#333", padding: 8, borderRadius: 8, gap: 5 },
  btnText: { color: "#fff" },
});