import { AuthProvider, useAuth } from "@/src/context/AuthContext";
import { useFonts } from "expo-font";
import { Stack, useRouter, useSegments } from "expo-router";
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from "react";
// Mantiene la pantalla de carga (Splash) visible
SplashScreen.preventAutoHideAsync();
function AuthRedirect() {
  const { token, isLoading } = useAuth();
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    if (isLoading) return;
    const inAuthGroup = segments[0] === "(auth)";
    if (!token && !inAuthGroup) router.replace("/(auth)/LoginComponent");
    else if (token && inAuthGroup) router.replace("/(tabs)");
  }, [token, isLoading, segments]);

  return null;
}

export default function RootLayout() {
  const [loaded, error] = useFonts({
    'ShadowsLight': require('@/assets/fonts/ShadowsIntoLight-Regular.ttf'),
  });

  useEffect(() => {
    if (loaded || error) {
      // Oculta la pantalla de carga cuando la fuente está lista o hay error
      SplashScreen.hideAsync();
    }
  }, [loaded, error]);

  // Si no ha cargado, no renderizamos nada (evita errores visuales)
  if (!loaded && !error) {
    return null;
  }
  {/*return <Stack
    screenOptions={{
      title: "Home",
      headerShown: false,
    }}
  />;*/}
  return (
    <AuthProvider>
      <AuthRedirect />
      <Stack>
        <Stack.Screen name="(auth)" options={{ headerShown: false }} />
        <Stack.Screen name="(tabs)" options={{ headerShown: false, headerTintColor: "#e10000ff" }} />
      </Stack>
    </AuthProvider>
  );
}