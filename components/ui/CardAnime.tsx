import React, { useRef, useContext } from 'react';
import { View, Text, ImageBackground, StyleSheet, TouchableOpacity, Pressable, Dimensions } from "react-native";
import { Ionicons } from '@expo/vector-icons';
import { FavoritosContext } from "@/context/FavoritosContext";
import { useDownload } from "@/context/DownloadContext";
import { Animated } from "react-native";





const { width } = Dimensions.get('window');
const CARD_WIDTH = 230;
const CARD_HEIGHT = 300;

export default function CardAnime({
    imageUrl,
  title = 'Título desconhecido',
  score = 'N/A',
  onPress = () => {},
  mal_id,
}) {
  const { favoritos, toggleFavoritos } = useContext(FavoritosContext);

  // Verifica se o anime está nos favoritos
  const isFavorito = mal_id ? favoritos.some(f => f.mal_id === mal_id) : false;

  const scale = useRef(new Animated.Value(1)).current;

    const onPressIn = () => {
    Animated.spring(scale, {
    toValue: 0.95,
    useNativeDriver: true,
    }).start();
    };

    const onPressOut = () => {
    Animated.spring(scale, {
    toValue: 1,
    useNativeDriver: true,
    }).start();
    };


  return (
    <Animated.View style={{ transform: [{ scale }] }}>
    <TouchableOpacity 
      onPress={onPress} 
      onPressIn={onPressIn}
      onPressOut={onPressOut}
      activeOpacity={0.8} 
      style={styles.cardContainer}
      >
      <ImageBackground
        source={{ uri: imageUrl || 'https://via.placeholder.com/230x300?text=Sem+Imagem' }}
        style={styles.capa}
        imageStyle={styles.imageStyle}
      >
        <View style={styles.overlay}>
          {/* Título */}
          <Text style={styles.title} numberOfLines={2}>{title}</Text>

          {/* Score e coração */}
          <View style={styles.topRight}>
            <View style={styles.scoreBadge}>
              <Text style={styles.scoreText}>{score ?? "N/A"}</Text>
            </View>

            {mal_id && (
              <Pressable
                onPress={() => toggleFavoritos({ mal_id, title, imageUrl, score })}
                style={styles.favoriteBtn}
              >
                <Ionicons
                  name={isFavorito ? "heart" : "heart-outline"}
                  size={28}
                  color="#FF3B30"
                />
              </Pressable>
            )}
          </View>
        </View>
      </ImageBackground>
    </TouchableOpacity>
  </Animated.View>
  );
}

const styles = StyleSheet.create({
  cardContainer: {
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
    marginRight: 12,
    borderRadius: 20,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: '#18181F',
  },
  capa: { flex: 1, justifyContent: 'flex-end' },
  imageStyle: { borderRadius: 20 },
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.45)', justifyContent: 'flex-end', padding: 10 },
  title: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    textShadowColor: 'rgba(0,0,0,0.9)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 4,
    marginBottom: 8
  },
  topRight: { position: 'absolute', top: 10, right: 10, flexDirection: 'row', alignItems: 'center', gap: 8 },
  scoreBadge: { backgroundColor: 'rgba(0,179,255,0.85)', borderRadius: 12, paddingHorizontal: 8, paddingVertical: 3 },
  scoreText: { color: '#fff', fontWeight: 'bold', fontSize: 14 },
  favoriteBtn: { marginLeft: 5 },
});