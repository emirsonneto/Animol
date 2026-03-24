import { View, Text, StyleSheet,Pressable, FlatList, ActivityIndicator } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import api from "@/services/api";
import CardGenere from "@/components/ui/CardGenere";
import { Ionicons } from "@expo/vector-icons";

export default function SearchAnime() {

  const router = useRouter();
  const { query } = useLocalSearchParams();

  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    searchAnime();
  }, []);

  const searchAnime = async () => {
    try {
      const response = await api.get(`anime?q=${query}&limit=25`);
      setResults(response.data.data || []);
    } catch (err) {
      console.log("Erro na pesquisa:", err);
    } finally {
      setLoading(false);
    }
  };

  const renderItem = ({ item }) => (
    <CardGenere
      imageUrl={item.images?.jpg?.large_image_url}
      title={item.title}
      score={item.score?.toFixed(1)}
      onPress={() =>
        router.push({
          pathname: "/animeDetails",
          params: { animeId: item.mal_id.toString() }
        })
        }
    />
  );

  return (
    <View style={{ flex:1, padding:10, backgroundColor:"#09090F" }}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={26} color="#fff" />
        </Pressable>
      </View>
      {loading ? (
        <ActivityIndicator size="large" color="#00BFFF" />
      ) : (
        <FlatList
          data={results}
          renderItem={renderItem}
          keyExtractor={item => item.mal_id.toString()}
          numColumns={2}
        />
      )}

    </View>
  );
}

const styles=StyleSheet.create({
   header:{padding:20,},
})