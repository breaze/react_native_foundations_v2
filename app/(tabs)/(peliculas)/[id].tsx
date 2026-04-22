import { StackActions } from '@react-navigation/native';
import { Stack, useFocusEffect, useLocalSearchParams, useNavigation } from 'expo-router';
import { useCallback } from 'react';
import { StyleSheet, Text, View } from 'react-native';
export default function DetallePeliculaScreen() {
    // 1. Extraemos los parámetros que pasaste en el href del Link
    const { id, titulo } = useLocalSearchParams();
    const navigation = useNavigation();
    useFocusEffect(
        useCallback(() => {
            // Esta parte se ejecuta cuando la pantalla gana el foco (entras)

            return () => {
                // Esta parte se ejecuta cuando la pantalla pierde el foco (te vas a otro tab)
                // Usamos popToTop para resetear el historial de este Stack en particular
                if (navigation.canGoBack()) {
                    navigation.dispatch(StackActions.popToTop());
                }
            };
        }, [navigation])
    );
    return (
        <View style={styles.container}>
            {/* 2. Configuramos dinámicamente el Header (la barra superior) */}
            <Stack.Screen
                options={{
                    title: titulo as string || "Detalle",
                    headerShown: true,
                    headerBackTitle: "", // Texto para el botón de atrás en iOS
                }}
            />

            <View style={styles.contenido}>
                <Text style={styles.idTexto}>ID de Película: {id}</Text>

                <View style={styles.tarjeta}>
                    <Text style={styles.titulo}>{titulo}</Text>
                    <View style={styles.separador} />
                    <Text style={styles.descripcion}>
                        Descripcion de la pelicula "{titulo}"
                    </Text>

                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
    },
    contenido: {
        padding: 20,
        alignItems: 'center',
    },
    idTexto: {
        fontSize: 12,
        color: '#999',
        marginBottom: 10,
        textTransform: 'uppercase',
    },
    tarjeta: {
        width: '100%',
        backgroundColor: '#fff',
        borderRadius: 15,
        padding: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 3, // Sombra para Android
    },
    titulo: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#333',
        textAlign: 'center',
    },
    separador: {
        height: 2,
        backgroundColor: '#c0c6d7ff', // Usando tu color del item
        marginVertical: 15,
        width: '50%',
        alignSelf: 'center',
    },
    descripcion: {
        fontSize: 16,
        color: '#666',
        lineHeight: 22,
        textAlign: 'center',
    },
});