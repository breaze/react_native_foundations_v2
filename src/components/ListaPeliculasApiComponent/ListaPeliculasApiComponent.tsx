import { Image, StyleSheet, Text, View } from "react-native";
export default function ListaPeliculasApiComponent(props: { pelicula: any }) {
    const peliculaApi = props.pelicula;
    return (
        <View>
            <Text>{peliculaApi.title}</Text>
            <Text>{peliculaApi.id}</Text>
            <Image
                source={{ uri: peliculaApi.image_url }}
                style={styles.logo}
            />
        </View>
    )
}

const styles = StyleSheet.create({
    logo: {
        width: 66,
        height: 58,
    },
});