import { View, Text, StyleSheet, ImageBackground, Pressable } from "react-native";
import { useRouter } from "expo-router";



export default function CardFavorito({ anime }) {
  const router = useRouter();

  if (!anime) return null;

  return (
    <Pressable
      style={styles.card}
      onPress={() =>
        router.push({
          pathname: "/animeDetails",
          params: { animeId: anime.mal_id?.toString() }
        })
      }
    >
      <ImageBackground
        source={{ uri: anime.imageUrl || 'https://via.placeholder.com/230x300?text=Sem+Imagem' }}
        style={styles.image}
        imageStyle={{ borderRadius: 12 }}
      />

      <Text numberOfLines={1} style={styles.title}>
        {anime.title}
      </Text>

      <Text style={styles.score}>⭐ {anime.score}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: "48%",
  },
  image: {
    width: "100%",
    height: 200,
  },
  title: {
    color: "#fff",
    fontSize: 14,
    marginTop: 5,
  },
  score: {
    color: "#A0A0A0",
    fontSize: 12,
  }
});