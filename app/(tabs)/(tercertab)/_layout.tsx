import { Drawer } from "expo-router/drawer";

export default function TercerTabLayout() {
    return (
        <Drawer screenOptions={{ headerShown: true }}>
            <Drawer.Screen
                name="index"
                options={{ title: "Inicio" }}
            />
            <Drawer.Screen
                name="configuracion"
                options={{ title: "Configuración" }}
            />
        </Drawer>
    );
}
