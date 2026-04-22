import { Stack } from "expo-router";
export default function HomePeliculasLayout() {
    return (
        <Stack>
            <Stack.Screen name="index" options={{ headerShown: false }} />
        </Stack>
    )
}