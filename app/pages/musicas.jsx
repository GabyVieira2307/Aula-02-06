import { View, Text, FlatList, StyleSheet } from "react-native";
import { musicas } from "../dados/musicas";

export default function Profissionais() {
    return (
        <View style={styles.container}>
            <Text style={styles.titulo}>🎵 Melodify</Text>

            <FlatList
                data={musicas}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <View style={styles.card}>
                        <Text style={styles.nome}>{item.Nome}</Text>
                        <Text style={styles.cantor}>🎤 {item.Cantor}</Text>
                        <Text style={styles.sobre}>{item.Sobre}</Text>
                    </View>
                )}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#121212",
        padding: 15,
    },

    titulo: {
        fontSize: 32,
        fontWeight: "bold",
        color: "#00E5FF",
        textAlign: "center",
        marginVertical: 20,
    },

    card: {
        backgroundColor: "#1E1E1E",
        borderLeftWidth: 5,
        borderLeftColor: "#7B2CBF",
        borderRadius: 12,
        padding: 15,
        marginBottom: 15,
    },

    nome: {
        fontSize: 20,
        fontWeight: "bold",
        color: "#FFFFFF",
        marginBottom: 5,
    },

    cantor: {
        fontSize: 16,
        color: "#00E5FF",
        marginBottom: 8,
    },

    sobre: {
        fontSize: 14,
        color: "#B0B0B0",
        lineHeight: 20,
    },
});