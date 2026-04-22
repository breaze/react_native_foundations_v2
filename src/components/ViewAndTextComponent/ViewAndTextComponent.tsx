import { StyleSheet, Text, View } from "react-native";

export default function ViewAndTextComponent() {
    const DATA = [
        {
            id: 'bd7acbea-c1b1-46c2-aed5-3ad53abb28ba',
            title: 'First Item',
        },
        {
            id: '3ac68afc-c605-48d3-a4f8-fbd91aa97f63',
            title: 'Second Item',
        },
        {
            id: '58694a0f-3da1-471f-bd96-145571e29d72',
            title: 'Third Item',
        },
    ];
    return (
        <View
            style={styles.contenedor}
        >
            <Text
                style={styles.encabezado}
            >Hola Mundo</Text>
            <Text
                numberOfLines={100}
            >
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Ad facere non ducimus illo id? Quis non quia commodi possimus, recusandae nemo sapiente, expedita alias tempore dolor in reprehenderit at omnis.
            </Text>

        </View>
    );
}
const styles = StyleSheet.create({
    contenedor: {
        flex: 0.8,
        backgroundColor: "#354F2C",
        //width: "70%",
        paddingTop: 20,
        paddingBottom: 20,
        paddingLeft: 100,
        paddingRight: 10,
        //alignSelf: "flex-start"
    },
    encabezado: {
        fontSize: 24,
        fontWeight: "bold",
        fontStyle: "italic",
        alignSelf: "center",
        color: "#fff",
        margin: 20,
        fontFamily: "ShadowsLight"
    }
});