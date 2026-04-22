
import { Stack } from "expo-router";

export default function HomeStackLayout() {
    return (
        <Stack
            screenOptions={{
                headerBackButtonDisplayMode: "minimal",
                title: "",
            }}
        >
            <Stack.Screen name="index" options={{ headerShown: false }} />
            <Stack.Screen name="OtroComponente" />
            <Stack.Screen name="ComponenteAdicional" options={{ title: "Componente Adicional", headerShown: false }} />
        </Stack>
    );
}