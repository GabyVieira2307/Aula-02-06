import { View, Text, StyleSheet } from 'react-native';

export default function Inicio() {
    return (
        <View style={styles.container}>

            <Text style={styles.titulo}>
                🎵 Bem-vindo ao Melodify
            </Text>

            <Text style={styles.subtitulo}>
                Destaques da Semana
            </Text>

            <View style={styles.card}>
                <Text style={styles.musica}>Príncipe da Paz</Text>
                <Text style={styles.cantor}>🎤 Colo de Deus</Text>
            </View>

            <View style={styles.card}>
                <Text style={styles.musica}>Yeshua</Text>
                <Text style={styles.cantor}>🎤 Colo de Deus</Text>
            </View>

            <View style={styles.card}>
                <Text style={styles.musica}>Lugar Secreto</Text>
                <Text style={styles.cantor}>🎤 Gabriela Rocha</Text>
            </View>

            <View style={styles.card}>
                <Text style={styles.musica}>Oceanos</Text>
                <Text style={styles.cantor}>🎤 Hillsong United</Text>
            </View>

        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#121212',
        padding: 20,
    },

    titulo: {
        color: '#22D3EE',
        fontSize: 28,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 10,
    },

    subtitulo: {
        color: '#FFFFFF',
        fontSize: 18,
        marginBottom: 20,
    },

    card: {
        backgroundColor: '#1E1E1E',
        borderLeftWidth: 5,
        borderLeftColor: '#7B2CBF',
        borderRadius: 15,
        padding: 15,
        marginBottom: 15,
    },

    musica: {
        color: '#FFFFFF',
        fontSize: 20,
        fontWeight: 'bold',
    },

    cantor: {
        color: '#22D3EE',
        fontSize: 16,
        marginTop: 5,
    },
});