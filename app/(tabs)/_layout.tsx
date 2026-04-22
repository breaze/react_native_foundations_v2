import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
export default function TabsLayout() {
    return (
        <Tabs screenOptions={{ tabBarActiveTintColor: "#e10000ff", headerShown: false }} >
            <Tabs.Screen
                name="(inicio)"
                options={{
                    title: "Inicio",
                    tabBarIcon: ({ color }) => <Ionicons name="home" size={24} color={color} />,
                }}
            />
            <Tabs.Screen
                name="SegundoTab"
                options={{
                    title: "Formulario",
                    tabBarIcon: ({ color }) => <Ionicons name="list" size={24} color={color} />,
                }}
            />
            <Tabs.Screen
                name="(peliculas)"
                options={{
                    title: "Peliculas",
                    tabBarIcon: ({ color }) => <MaterialIcons name="list" size={24} color={color} />,
                }}
            />
            <Tabs.Screen
                name="(tercertab)"
                options={{
                    title: "Menú",
                    tabBarIcon: ({ color }) => <Ionicons name="menu" size={24} color={color} />,
                }}
            />
        </Tabs >
    )
}