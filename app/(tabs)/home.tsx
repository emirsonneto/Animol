import { 
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  Pressable,
  ActivityIndicator,
  FlatList,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { FavoritosContext } from "@/context/FavoritosContext";
import React, { useState,useEffect } from 'react';
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from '@expo/vector-icons';
import CardAnime from '@/components/ui/CardAnime';
import api from "@/services/api";
import Avatar from "@/components/ui/Avatar";

export default function Home() {

  const [animesTop, setAnimesTop] = useState([]);
  const [animesSeason, setAnimesSeason] = useState([]);
  const [search, setSearch] = useState("");
  const [loadingTop, setLoadingTop] = useState(true);
  const [loadingSeason, setLoadingSeason] = useState(true);
  const [animesMovies, setAnimesMovies] = useState([]);
  const [loadingMovies, setLoadingMovies] = useState(true);
  const router = useRouter();
  
 
  useEffect(() => {
  const loadTop = async () => {
    try {
      const response = await api.get("top/anime?filter=bypopularity&limit=15"); // menos itens pra teste
      console.log("RESPOSTA COMPLETA:", response);        // <--- mostra tudo
      console.log("DADOS:", response.data);              // <--- mostra o .data
      console.log("ARRAY DE ANIME:", response.data?.data); // <--- o array real
      setAnimesTop(response.data?.data || []);           // previne undefined
    } catch (err) {
      console.log("Erro no top/anime:", err);
    } finally {
      setLoadingTop(false);
    }
  };
  loadTop();
}, []);

  useEffect(() => {
    const loadSeason = async () => {
      try {
        const response = await api.get("seasons/now?limit=20");
        setAnimesSeason(prev => [...prev, ...response.data.data]);
      } catch (err) {
        console.log("Erro em seasons/now:", err);
      } finally {
        setLoadingSeason(false);
      }
    };
    loadSeason();
  }, []);

useEffect(() => {
  const loadMovies = async () => {
    try {
      const response = await api.get("top/anime?type=movie&limit=20"); // apenas filmes
      setAnimesMovies(response.data?.data || []);
    } catch (err) {
      console.log("Erro ao carregar filmes:", err);
    } finally {
      setLoadingMovies(false);
    }
  };
  loadMovies();
}, []);

  const renderItem = ({ item }) => (
    <CardAnime
      imageUrl={item.images?.jpg?.large_image_url}
      title={item.title}
      score={typeof item.score === "number" ? item.score.toFixed(1) : "N/A"}
      onPress={() =>
        router.push({
          pathname: "/animeDetails",
          params: { animeId: item.mal_id.toString() }
        })
      }
    />
  ); 

  return (
    <SafeAreaView style={styles.main}>
      <ScrollView>

        {/* HEADER */}
        <View style={styles.container}>
          <View style={styles.header}>
            <View>
              <Text style={styles.headerTitle}>Olá, OtaKu!</Text>
              <Text style={styles.headerParag}>Ver as ultimas novidades.</Text>
            </View>
            <Avatar style={styles.avatar}/>
          </View>
        </View>

        {/* SEARCH */}
        <View style={styles.container}>
          <View style={styles.boxSearch}>
            <View style={styles.search}>
               <TextInput 
                placeholder="Procurar por animes e filmes ..."
                placeholderTextColor="#fff"
                style={styles.searchText}
                value={search}
                onChangeText={setSearch}
                />
            <Pressable
                onPress={() => {
                  if (!search?.trim()) return;

                  router.push({
                    pathname: "/searchAnime",
                    params: { query: search.trim() }
                  });

                  setSearch("");
                }}
              >
                <Ionicons 
                  name="search-outline" 
                  size={28} 
                  color="#A0A0A0"
                />
              </Pressable>

            </View>
          </View>
        </View>

        {/* CATEGORIAS */}
        <Text style={styles.category}>Categorias</Text>

        <View style={styles.container}>
          <View style={styles.menuCategory}>

            <View style={styles.card}>
              <Pressable
                style={styles.itemCategory}
                onPress={() =>
                  router.push({
                    pathname: "/animeGenere",
                    params: { genreId: "1", name: "Ação" }
                  })
                }
              >
                <Ionicons name="flash" size={25} color="#00BFFF" />
              </Pressable>
              <Text style={styles.label}>Ação</Text>
            </View>

            <View style={styles.card}>
              <Pressable
                style={styles.itemCategory}
                onPress={() =>
                  router.push({
                    pathname: "/animeGenere",
                    params: { genreId: "22", name: "Romance" }
                  })
                }
              >
                <Ionicons name="heart" size={25} color="#FF69B4" />
              </Pressable>
              <Text style={styles.label}>Romance</Text>
            </View>

            <View style={styles.card}>
                <Pressable
                style={styles.itemCategory}
                onPress={() =>
                router.push({
                pathname: "/animeGenere",
                params: { genreId: "2", name: "Aventura" }
                })
                }
                >
                <Ionicons name="compass" size={22} color="#00FFAA" />
                </Pressable>
                <Text style={styles.label}>Aventura</Text>
            </View>

            <View style={styles.card}>
              <Pressable
                style={styles.itemCategory}
                onPress={() =>
                  router.push({
                    pathname: "/animeGenere",
                    params: { genreId: "10", name: "Fantasia" }
                  })
                }
              >
                <Ionicons name="sparkles" size={25} color="#9090F1" />
              </Pressable>
              <Text style={styles.label}>Fantasia</Text>
            </View>

                <View style={styles.card}>
                <Pressable
                style={styles.itemCategory}
                onPress={() =>
                router.push({
                pathname: "/animeGenere",
                params: { genreId: "6", name: "Coleção" }
                })
                }
                >
                <Ionicons name="planet-outline" size={25} color="#FFA500" />
                </Pressable>
                <Text style={styles.label}>Misterio</Text>
                </View>

          </View>
        </View>

        {/* MAIS ASSISTIDOS */}
        <Text style={styles.category}>Mais Assistidos</Text>

{loadingTop ? (
  <ActivityIndicator size="large" color="#00BFFF" style={{ margin: 40 }} />
) : (
  <FlatList
    data={animesTop}
    horizontal
    showsHorizontalScrollIndicator={false}
    contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 20 }}
    keyExtractor={(item) => item.mal_id.toString()}
    renderItem={({ item }) => (
      <CardAnime
        mal_id={item.mal_id}
        title={item.title}
        score={item.score?.toFixed(1) || "N/A"}
        imageUrl={item.images?.jpg?.image_url || 'https://via.placeholder.com/230x300?text=Sem+Imagem'}
        onPress={() =>
          router.push({
            pathname: "/animeDetails",
            params: { animeId: item.mal_id }
          })
        }
      />
    )}
  />
)}
        {/* NOVOS LANÇAMENTOS */}
      <Text style={styles.category}>Novos Lançamentos</Text>

{loadingSeason ? (
  <ActivityIndicator size="large" color="#00BFFF" style={{ margin: 40 }} />
) : (
  <FlatList
    data={animesSeason}
    horizontal
    showsHorizontalScrollIndicator={false}
    contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 20 }}
    keyExtractor={(item) => item.mal_id.toString()}
    renderItem={({ item }) => (
      <CardAnime
        mal_id={item.mal_id}
        title={item.title}
        score={item.score?.toFixed(1) || "N/A"}
        imageUrl={item.images?.jpg?.image_url || 'https://via.placeholder.com/230x300?text=Sem+Imagem'}
        onPress={() =>
          router.push({
            pathname: "/animeDetails",
            params: { animeId: item.mal_id }
          })
        }
      />
    )}
  />
)}
<Text style={styles.category}>Filmes de Anime</Text>

{loadingMovies ? (
  <ActivityIndicator size="large" color="#00BFFF" style={{ margin: 40 }} />
) : (
  <FlatList
    data={animesMovies}
    horizontal
    showsHorizontalScrollIndicator={false}
    contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 20 }}
    keyExtractor={(item) => item.mal_id.toString()}
    renderItem={({ item }) => (
      <CardAnime
        mal_id={item.mal_id}
        title={item.title}
        score={item.score?.toFixed(1) || "N/A"}
        imageUrl={item.images?.jpg?.image_url || 'https://via.placeholder.com/230x300?text=Sem+Imagem'}
        onPress={() =>
          router.push({
            pathname: "/animeDetails",
            params: { animeId: item.mal_id }
          })
        }
      />
    )}
  />
)}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  main:{
    flex:1,
    backgroundColor:'#09090F',
  },
  container:{
    alignItems:'center',
  },
  header:{
    height:52,
    width:318,
    justifyContent:'space-between',
    alignItems:'center',
    flexDirection:"row",
  },
  headerTitle:{
    color:"#A0A0A0",
    fontSize: 26,
    fontWeight:"bold",
  },
  headerParag:{
    color:"#00BFFF",
    fontSize: 16,
  },
  avatar:{
    width:55,
    height:55,
    borderRadius:60,
    borderWidth:2,
    borderColor:"#00BFFF",
  },
  boxSearch:{
    marginTop:30,
    width:318,
    height:52,
    borderRadius:18,
    backgroundColor: "rgba(118,118,128,0.12)",
    paddingHorizontal:10,
  },
  search:{
    flex:1,
    flexDirection:'row',
    alignItems:'center'
  },
  searchText:{
    flex:1,
    fontSize:16,
    color:"#fff",
  },
  category:{
    marginTop:20,
    marginBottom:10,
    marginLeft:20,
    fontSize:20,
    fontWeight:"bold",
    color:"#fff",
  },
  menuCategory:{
    flexDirection:"row",
    gap:10,
  },
  itemCategory:{
    width:52,
    height:52,
    backgroundColor:"#18181F",
    borderRadius:12,
    justifyContent:"center",
    alignItems:"center",
  },
  label:{
    fontSize:10,
    color:"#A0A0A0",
    textAlign:"center"
  },
  card:{
    alignItems:"center",
  }
});