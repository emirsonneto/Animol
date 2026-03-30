
import React, {setState} from "react";


export function useTema(){

	const [tema, setTema] = useState(null);

	function escolheTema(tema){
		setTema(tema);
	}

return { tema , escolheTema}

}


// usando na tela home


import {useTema} from "./home";
import {Text,Pressable,TextInput,View} from "react-native";


export default function Home(){

	const list_tema = ["branco","escuro","verde"];

	return (
		<View style={styles.tema}>
			<Pressable onPress={escolheTema}>
				<TextInput 
					value={tema}
					placeholder="Difinir tema" />
					onChangeText={escolheTema}
				<Text>difinir</Text>
			</Pressable>
		</view>
		)
	}


	const styles=StyleSheet.create({
		tema:{
			backgroundColor:{tema?"fff":"#333"}
		}
	}); 

