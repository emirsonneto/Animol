
import * as ImagePicker from 'expo-image-picker';
import { useState } from "react";
import { View, Image, Pressable, Text } from "react-native";



export default function Avatar({style}){

  const [image, setImage] = useState(null);

  const pickImage = async () => {

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1,1],
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };
  return (
    <View>
     <Pressable onPress={pickImage} style={style}>
      {image ? (
        <Image source={{ uri: image }} style={{ width: '100%', height: '100%', borderRadius:50, }} />
      ) : (
        <View style={{ width: '100%', height: '100%', backgroundColor: '#ccc', borderRadius:50, }} />
      )}
    </Pressable>
  </View>
  );
}


