import { FlatList, StyleSheet, View } from "react-native";
import ItemRenderizadoComponent from "../ItemRenderizadoComponent/ItemRenderizadoComponent";

export default function FlatListComponent() {
    const DATA = [
        { clave: '1', titulo: 'La piel que habito', imagen: require("@/assets/images/la_piel_que_habito.jpg") },
        { clave: '2', titulo: 'La Vieja Guardia', imagen: require("@/assets/images/vieja_guardia.jpeg") },
        { clave: '3', titulo: 'El Rey Arturo', imagen: require("@/assets/images/rey_arturo.jpg") },
        { clave: '4', titulo: 'La piel que habito', imagen: require("@/assets/images/la_piel_que_habito.jpg") },
        { clave: '5', titulo: 'La Vieja Guardia', imagen: require("@/assets/images/vieja_guardia.jpeg") },
        { clave: '6', titulo: 'El Rey Arturo', imagen: require("@/assets/images/rey_arturo.jpg") },
        { clave: '7', titulo: 'La piel que habito', imagen: require("@/assets/images/la_piel_que_habito.jpg") },
        { clave: '8', titulo: 'La Vieja Guardia', imagen: require("@/assets/images/vieja_guardia.jpeg") },
        { clave: '9', titulo: 'El Rey Arturo', imagen: require("@/assets/images/rey_arturo.jpg") },
        { clave: '10', titulo: 'La piel que habito', imagen: require("@/assets/images/la_piel_que_habito.jpg") },
        { clave: '11', titulo: 'La Vieja Guardia', imagen: require("@/assets/images/vieja_guardia.jpeg") },
        { clave: '12', titulo: 'El Rey Arturo', imagen: require("@/assets/images/rey_arturo.jpg") },
        { clave: '12', titulo: 'El Rey Arturo', imagen: require("@/assets/images/rey_arturo.jpg") },
    ];
    return (
        <View style={styles.contenedor}>
            <FlatList
                data={DATA}
                renderItem={({ item }) => <ItemRenderizadoComponent titulo={item.titulo} clave={item.clave} imagen={item.imagen} />}
                keyExtractor={item => item.clave}
                numColumns={2}
                columnWrapperStyle={{
                    //flex: 1,
                    gap: 10,
                    paddingHorizontal: 10,
                    justifyContent: "flex-start",

                }}
            />
        </View>
    );
}
const styles = StyleSheet.create({
    contenedor: {
        flex: 1,
        paddingTop: 24,

    },
});