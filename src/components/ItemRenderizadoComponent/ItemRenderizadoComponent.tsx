import { Link } from "expo-router";
import { Image, ImageSourcePropType, Pressable, StyleSheet, Text, View } from "react-native";
export default function ItemRenderizadoComponent(props: { titulo: string, clave: string, imagen: ImageSourcePropType }) {
    return (

        <View style={styles.contenedor}>
            <Link
                href={{
                    pathname: "/(peliculas)/[id]" as any,
                    params: { id: props.clave, titulo: props.titulo }
                }}
                asChild
            >
                <Pressable>
                    <View style={styles.contenedorImagen}>
                        <Image
                            source={props.imagen}
                            style={styles.imagen}

                        />
                    </View>
                    <Text style={styles.titulo}>{props.titulo}</Text>
                </Pressable>

            </Link>
        </View>

    );
}

const styles = StyleSheet.create({

    titulo: {
        fontSize: 20,
        padding: 10,
    },
    contenedorImagen: {
        width: '100%',
        height: 150, // <--- ALTURA FIJA para que todas las imágenes midan lo mismo
        backgroundColor: '#eee', // Color de fondo mientras carga
    },
    contenedor: {

        flex: 0.5,
        marginVertical: 5,
        backgroundColor: '#c0c6d7ff',
        overflow: 'hidden',
        borderRadius: 10,
    },
    imagen: {
        width: '100%',
        height: '100%',
        resizeMode: "cover", // <--- IMPORTANTE: Recorta la imagen para llenar el espacio sin deformarse

    },
});