import { StyleSheet, Text, View } from 'react-native';

export default function TextosAnidadosComponent() {
    return (
        <View

        >
            <Text
                style={styles.textoPrueba}
            >
                Hola desde{"\n"}
                <Text
                    style={styles.textoInterno}
                >
                    TextosAnidadosComponent
                </Text>
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({

    textoPrueba: {
        fontFamily: "ShadowsLight",
        fontSize: 20,

    },
    textoInterno: {
        color: "#b40f5fff",
        fontStyle: "italic",
        fontWeight: "bold",

    }

});
