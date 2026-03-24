import React, { useState } from "react";
import { View, StyleSheet, ActivityIndicator } from "react-native";
import YoutubePlayer from "react-native-youtube-iframe";
import { SafeAreaView } from "react-native-safe-area-context";
import { useDownload } from "@/context/DownloadContext";
import { useRouter, useLocalSearchParams } from "expo-router";



export default function TrailerPlayer() {
  const { videoId } = useLocalSearchParams();
  const [loading, setLoading] = useState(true);
  

  return (
    <SafeAreaView style={styles.container}>
      {loading && (
        <ActivityIndicator size="large" color="#00BFFF" style={{ marginTop: 50 }} />
      )}

      <YoutubePlayer
        height={250}
        play={true}
        videoId={videoId}
        onReady={() => setLoading(false)}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
    justifyContent: "center",
  },
});