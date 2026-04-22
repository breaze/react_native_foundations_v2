import ListaPeliculasApiComponent from "@/src/components/ListaPeliculasApiComponent/ListaPeliculasApiComponent";
import axios from "axios";
import { useEffect, useState } from "react";
import { FlatList, View } from "react-native";
export default function OtroComponente() {
    const [data, setData] = useState<any>([]);
    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await axios.get(
                    process.env.EXPO_PUBLIC_API_URL as string
                );
                setData(response.data);

            } catch (error) {
                console.error("Error:", error);
            }
        };
        fetchData();
    }, []);
    useEffect(() => {
        if (data.length > 0) {
            console.log("La lista se ha actualizado con", data.length, "películas");
        }
    }, [data]);

    return (
        <View>
            <FlatList
                data={data}
                renderItem={({ item }) => <ListaPeliculasApiComponent pelicula={item} />}
                keyExtractor={item => item.id}
                numColumns={1}

            />
        </View>
    )
}