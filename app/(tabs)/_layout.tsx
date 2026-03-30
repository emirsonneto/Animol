import { FavoritosProvider } from '@/context/FavoritosContext'
import { Tabs } from "expo-router";
import { Ionicons } from '@expo/vector-icons';


export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
			headerShown: false,
    	tabBarStyle: {
      backgroundColor: '#09090F',
      height: 95,             
      borderTopWidth: 0,
      paddingBottom: 20,      
    },
  }}
    >
	<Tabs.Screen
	name="home"
	options={{
	title: "home",
	tabBarIcon: ({ color, size }) => (
	<Ionicons name="home-outline" size={size} color={color} />
	)
	}}
	/>
	
	<Tabs.Screen
	name="favoritos"
	options={{
	title: "favoritos",
	tabBarIcon: ({ color, size }) => (
	<Ionicons name="heart-outline" size={size} color={color} />
	)
	}}
	/>

	<Tabs.Screen
	name="download"
	options={{
	title: "download",
	tabBarIcon: ({ color, size }) => (
	<Ionicons name="arrow-down-circle-outline" size={size} color={color} />
	)
	}}
	/>
	
	<Tabs.Screen
  name="index"
  options={{
    href: null, // 👈 ESCONDE
  }}
	/>

  </Tabs>
  );
}
