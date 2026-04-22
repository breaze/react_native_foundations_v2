import { Picker } from "@react-native-picker/picker";
import { useState } from "react";
import { Alert, Keyboard, StyleSheet, Text, TextInput, TouchableOpacity, TouchableWithoutFeedback, View } from "react-native";
export default function FormularioComponent() {
    const opcionesPicker = [
        { label: "Opcion 1", value: "Opt1", color: "#000" }, // Tu opción con color
        { label: "Opcion 2", value: "Opt2", color: "#000" },
        { label: "Opcion 3", value: "Opt3", color: "#000" },
        { label: "Opcion 4", value: "Opt4", color: "#000" },
        { label: "Opcion 5", value: "Opt5", color: "#000" },
    ];
    const [enviado, setEnviado] = useState(false);
    const [formulario, setFormulario] = useState({
        nombre: '',
        password: '',
        numero: '',
        correo: '',
        telefono: '',
        multilinea: '',
        selector: 'Opt1',
    });
    const [errores, setErrores] = useState({
        nombre: false,
        password: false,
        numero: false,
        correo: false,
        telefono: false,
        multilinea: false,
    });

    const handleInput = (campo: string, valor: string) => {
        setFormulario({
            ...formulario,
            [campo]: valor,
        });
        setErrores({
            ...errores,
            [campo]: valor === "",
        });
        setEnviado(false);
    }

    const handleSubmit = () => {
        const nuevosErrores = {
            nombre: formulario.nombre === "",
            password: formulario.password === "",
            numero: formulario.numero === "",
            correo: formulario.correo === "",
            telefono: formulario.telefono === "",
            multilinea: formulario.multilinea === "",
        };
        setErrores(nuevosErrores);
        //const tieneErrores = Object.values(nuevosErrores).some(error => error === true);
        //if (tieneErrores) {
        if (nuevosErrores.nombre || nuevosErrores.password || nuevosErrores.numero || nuevosErrores.correo || nuevosErrores.telefono || nuevosErrores.multilinea) {
            setEnviado(false);
            Alert.alert('Error', 'Por favor, completa todos los campos');
        } else {
            setEnviado(true);
        }

    }
    return (
        <View>
            <TouchableWithoutFeedback onPress={() => Keyboard.dismiss()} accessible={false}>
                <View style={styles.contenedor}>
                    <Text
                        style={styles.titulo}
                    > Formulario </Text>
                    <View>
                        <TextInput
                            style={[styles.input, errores.nombre && styles.inputError]}
                            placeholderTextColor="#888"
                            placeholder="Nombre"
                            onChangeText={(valor) => handleInput('nombre', valor)}
                            value={formulario.nombre}
                        />
                        <TextInput
                            style={[styles.input, errores.password && styles.inputError]}
                            placeholderTextColor="#888"
                            secureTextEntry={true}
                            placeholder="Password"
                            autoCapitalize="none"
                            autoCorrect={false}
                            onChangeText={(valor) => handleInput('password', valor)}
                            value={formulario.password}
                        />
                        <TextInput
                            placeholderTextColor="#888"
                            style={[styles.input, errores.numero && styles.inputError]}
                            placeholder="Numero"
                            keyboardType="numeric"
                            onChangeText={(valor) => handleInput('numero', valor)}
                            value={formulario.numero}
                        />
                        <TextInput
                            placeholderTextColor="#888"
                            style={[styles.input, errores.correo && styles.inputError]}
                            placeholder="Correo"
                            keyboardType="email-address"
                            onChangeText={(valor) => handleInput('correo', valor)}
                            value={formulario.correo}
                        />
                        <TextInput
                            placeholderTextColor="#888"
                            style={[styles.input, errores.telefono && styles.inputError]}
                            placeholder="Telefono"
                            keyboardType="phone-pad"
                            onChangeText={(valor) => handleInput('telefono', valor)}
                            value={formulario.telefono}
                        />
                        <TextInput
                            placeholderTextColor="#888"
                            style={[styles.input, errores.multilinea && styles.inputError]}
                            placeholder="Multilinea"
                            multiline={true}
                            onChangeText={(valor) => handleInput('multilinea', valor)}
                            value={formulario.multilinea}
                        />
                        <Picker
                            style={{ width: '80%', alignSelf: 'center' }}
                            selectedValue={formulario.selector}
                            onValueChange={(valor) => handleInput('selector', valor)}>
                            {opcionesPicker.map((item, index) => (
                                <Picker.Item
                                    key={index}
                                    label={item.label}
                                    value={item.value}
                                    color={item.color}
                                />
                            ))}
                        </Picker>
                        <TouchableOpacity
                            style={styles.boton}
                            onPress={handleSubmit}
                        >
                            <Text style={{ textAlign: 'center' }}>Enviar</Text>
                        </TouchableOpacity>
                        {enviado && (
                            <Text>{formulario.nombre}</Text>
                        )}
                        {enviado && (
                            <Text>{formulario.password}</Text>
                        )}
                        {enviado && (
                            <Text>{formulario.numero}</Text>
                        )}
                        {enviado && (
                            <Text>{formulario.correo}</Text>
                        )}
                        {enviado && (
                            <Text>{formulario.telefono}</Text>
                        )}
                        {enviado && (
                            <Text>{formulario.multilinea}</Text>
                        )}
                        {enviado && (
                            <Text>{formulario.selector}</Text>
                        )}
                    </View>
                </View>
            </TouchableWithoutFeedback>
        </View >
    );
};
const styles = StyleSheet.create({
    contenedor: {
        paddingTop: 50,
        paddingHorizontal: 10,
    },
    titulo: {
        fontSize: 20,
        fontWeight: 'bold',
        alignSelf: 'center',
        marginBottom: 24,
    },
    input: {
        borderWidth: 1,
        borderColor: '#ccc',
        padding: 10,
        marginBottom: 10,

        borderRadius: 5,
    },
    inputError: {
        borderColor: 'red',
        backgroundColor: '#fff5f5'
    },
    boton: {
        backgroundColor: '#e10000ff',
        padding: 10,
        borderRadius: 10,
        marginTop: 20,
        width: '80%',
        alignSelf: 'center',
    },
});