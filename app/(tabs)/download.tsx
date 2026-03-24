import React from "react";
import { View, Text, Pressable, FlatList, StyleSheet, ImageBackground } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useDownload } from "@/context/DownloadContext";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useLocalSearchParams } from "expo-router";




export default function Download() {
  
  const { downloads, addDownload, removeDownload } = useDownload();
  const router = useRouter();
  const { animeId } = useLocalSearchParams(); 
  
  if (!downloads.length) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.empty}>Nenhum download ainda 😢</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
      <Pressable
        onPress={() => {
          if (animeId) {
          router.push({
          pathname: "/animeDetails",
          params: { animeId },
              });
          } else {
              router.back();
              }
            }}>
          <Ionicons name="arrow-back" size={26} color="#fff" />
        </Pressable>
      </View>
      <FlatList
        data={downloads}
        keyExtractor={(item) => item.mal_id.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <ImageBackground
              source={{ uri: item.imageUrl }}
              style={styles.image}
              imageStyle={{ borderRadius: 10 }}
            />

            <View style={styles.info}>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.progress}>
                Baixando... {item.progress}%
              </Text>
            </View>
          </View>
        )}
      />
    </SafeAreaView>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#09090F",
    padding: 15,
  },
  card: {
    flexDirection: "row",
    marginBottom: 15,
    gap: 10,
  },
  image: {
    width: 80,
    height: 100,
  },
  info: {
    flex: 1,
    justifyContent: "center",
  },
  title: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "bold",
  },
  progress: {
    color: "#00BFFF",
    marginTop: 5,
  },
  empty: {
    color: "#A0A0A0",
    textAlign: "center",
    marginTop: 50,
  },
  row: { justifyContent: "space-between", marginBottom: 15 },
  header:{padding:20,}
});