import { View, Text, StyleSheet, FlatList } from "react-native";
import { favoritos } from '../dados/favoritos';

export default function Atendimentos() {
    return (
        <View style={styles.container}>

            <Text style={styles.titulo}>
                🎵 Músicas Favoritas
            </Text>

            <FlatList
                style={styles.flatList}
                data={favoritos}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <View style={styles.card}>
                        <Text style={styles.nome}>
                            {item.Nome}
                        </Text>

                        <Text style={styles.cantor}>
                            🎤 {item.Cantor}
                        </Text>

                        <Text style={styles.sobre}>
                            {item.Sobre}
                        </Text>
                    </View>
                )}
            />

        </View>
    );
}

const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: '#121212',
        paddingTop: 20,
    },

    titulo: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#00E5FF',
        textAlign: 'center',
        marginBottom: 20,
        marginTop: 10,
    },

    flatList: {
        paddingHorizontal: 16,
    },

    card: {
        backgroundColor: '#1E1E1E',
        borderRadius: 16,
        padding: 16,
        marginBottom: 12,
        borderLeftWidth: 5,
        borderLeftColor: '#7B2CBF',
    },

    nome: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#FFFFFF',
        marginBottom: 6,
    },

    cantor: {
        fontSize: 15,
        color: '#00E5FF',
        marginBottom: 8,
    },

    sobre: {
        fontSize: 14,
        color: '#B0B0B0',
    },

});