import axios from "axios";
import { Text, TouchableOpacity, View } from "react-native";
import { AutorResponseDto } from "../../../src/dtos/autor-response.dto";
import { CreateAutorDto } from "../../../src/dtos/create-autor.dto";
import { apiClient } from "../../../src/services/ApiClient";
export default function PostComponent() {
    const API = process.env.EXPO_PUBLIC_API_BIBLIOTECA;

    const hacerPost = async () => {
        try {
            const autor = {
                nombre: "6 Gabriel García Márquez",
                nacionalidad: "Colombiana"
            };
            console.log(`${API}/autores`);
            const response = await axios.post(`${API}/autores`, autor);

            console.log(response.data);
        } catch (error) {
            console.error("Error al guardar el autor:", error);
        }
    };
    const hacerPost2 = async () => {
        try {
            const token = "eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJzaW1vbiIsInJvbGVzIjpbIlJPTEVfQURNSU4iXSwiaWF0IjoxNzczMjU3NTcwLCJleHAiOjE3NzMzNDM5NzB9.MvVpu_Mj9HfFOCizleEhM0tqZJySU54xNTT07PHH1dQ";
            const autor = {
                nombre: "Prueba Token",
                nacionalidad: "Colombiana"
            };
            const config = {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
            console.log(`${API}/autores`);
            const response = await axios.post(`${API}/autores`, autor, config);

            console.log(response.data);
        } catch (error) {
            console.error("Error al guardar el autor:", error);
        }
    };
    const hacerPost3 = async () => {
        try {
            const autor: CreateAutorDto = {
                nombre: "Prueba logueado",
                nacionalidad: "Colombiana"
            };
            const response = await apiClient.post<AutorResponseDto>("/autores", autor, true);
            console.log(response);
        } catch (error) {
            console.error("Error al guardar el autor:", error);
        }
    };
    return (
        <View>
            <TouchableOpacity
                onPress={hacerPost3}
            >
                <Text>Ejecutar post</Text>
            </TouchableOpacity>
        </View>
    )
}