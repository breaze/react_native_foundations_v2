import { Alert, Button, Pressable, ScrollView, StyleSheet, Text, TouchableHighlight, TouchableOpacity, TouchableWithoutFeedback, View } from "react-native";

export default function AccionableComponent() {
    return (
        <ScrollView
            style={styles.container}
        >

            <View
            >
                <Text
                    style={styles.parrafo}
                >
                    Hola
                </Text>
                <Pressable
                    onPress={() => Alert.alert("Boton 1 presionado")}>
                    <Text style={styles.presionables}>
                        Boton 1
                    </Text>
                </Pressable>
                <TouchableOpacity
                    onPress={() => alert("Boton 2 presionado")}>
                    <Text style={styles.presionables}>
                        Boton 2
                    </Text>
                </TouchableOpacity>
                <TouchableHighlight
                    onPress={() => alert("Boton 3 presionado")}>
                    <Text style={styles.presionables}>
                        Boton 3
                    </Text>
                </TouchableHighlight>
                <TouchableWithoutFeedback
                    onPress={() => alert("Boton 4 presionado")}>
                    <Text style={styles.presionables}>
                        Boton 4
                    </Text>
                </TouchableWithoutFeedback>
                <Button
                    title="Boton5"
                    onPress={() => alert("Boton 5 presionado")}
                />
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        //flex: 1,
        //alignSelf: "center",
        //justifyContent: "center",
        //alignItems: "center",
        backgroundColor: "red",
        //height: "80%",

    },
    saludo: {
        fontSize: 30,
        fontWeight: "bold",

    },
    parrafo: {
        fontSize: 20,
        fontWeight: "normal",
        //alignSelf: "center",
    },
    contenedorParrafo: {
        padding: 20,
    },
    presionables: {

        padding: 10,
        borderRadius: 5,
        fontSize: 30,
    },
});
