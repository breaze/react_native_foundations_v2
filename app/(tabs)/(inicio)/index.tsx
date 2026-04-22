import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Button, Modal, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { useAuth } from '../../../src/context/AuthContext';
import { LoginRequestDto } from '../../../src/dtos/login-request.dto';
import { LoginResponseDto } from '../../../src/dtos/login-response.dto';
import { apiClient } from '../../../src/services/ApiClient';
import { asyncStorageService } from '../../../src/services/AsyncStorageService';
import { secureStorageService } from '../../../src/services/SecureStorageService';

const STORAGE_KEY = "test_key";

export default function Index() {
  const [visible, setVisible] = useState(false);
  const [name, setName] = useState("");
  const [storageResult, setStorageResult] = useState<string | null>(null);
  const router = useRouter();
  const { logout } = useAuth();

  const handleSet = async () => {
    await asyncStorageService.set(STORAGE_KEY, "Hola desde AsyncStorage");
  };

  const handleGet = async () => {
    const value = await asyncStorageService.get<string>(STORAGE_KEY);
    if (value === null) return;
    setStorageResult(value);
  };

  const handleClear = async () => {
    await asyncStorageService.clear();
    setStorageResult("Storage limpiado");
  };

  const [secureResult, setSecureResult] = useState<string | null>(null);

  const handleLogin = async () => {
    const body: LoginRequestDto = { username: "simon", password: "admin123" };
    const response = await apiClient.post<LoginResponseDto>("/auth/login", body);
    await secureStorageService.set<LoginResponseDto>("auth_session", response);
    const saved = await secureStorageService.get<LoginResponseDto>("auth_session");
    setSecureResult(saved ? saved.token : null);
  };
  return (
    <View
      style={{
        flex: 1,
        paddingTop: 60,
        paddingHorizontal: 10,
      }}
    >
      <TouchableOpacity onPress={logout}>
        <Text>Cerrar sesión</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => router.push("/OtroComponente")}>
        <Text>Ir a form</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => router.push("/PostComponent")}>
        <Text>Ir a post</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => setVisible(true)}>
        <Text>Abrir modal</Text>
      </TouchableOpacity>
      <Modal
        visible={visible}
        animationType="fade"
        transparent={true}
        onRequestClose={() => setVisible(false)}
      >
        <View style={styles.overlay}>
          <View style={styles.modalContainer}>
            <Text>Este es el contenido del modal</Text>
            <TextInput placeholder="Ingrese su nombre" value={name} onChangeText={setName} />
            <Button title="Cerrar" onPress={() => setVisible(false)} />
          </View>
        </View>
      </Modal>
      <Text>{name}</Text>

      <Text style={{ marginTop: 20, fontWeight: 'bold' }}>AsyncStorage test:</Text>
      <TouchableOpacity onPress={handleSet}><Text>Set</Text></TouchableOpacity>
      <TouchableOpacity onPress={handleGet}><Text>Get</Text></TouchableOpacity>
      <TouchableOpacity onPress={handleClear}><Text>Clear</Text></TouchableOpacity>
      {storageResult && <Text style={{ marginTop: 10 }}>{storageResult}</Text>}

      <Text style={{ marginTop: 20, fontWeight: 'bold' }}>SecureStore test:</Text>
      <TouchableOpacity onPress={handleLogin}><Text>Login y guardar en SecureStore</Text></TouchableOpacity>
      {secureResult && <Text style={{ marginTop: 10 }}>{secureResult}</Text>}
    </View>
  );
}
const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    width: 300,
    padding: 20,
    backgroundColor: 'white',
    borderRadius: 10,
  },
});