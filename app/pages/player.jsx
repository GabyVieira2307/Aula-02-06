import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import IonIcons from '@expo/vector-icons/Ionicons';


export default function Player() {
    return (
        <View style={styles.container}>

            <Image
                source={{ uri: 'https://via.placeholder.com/300' }}
                style={styles.capa}
            />

            <Text style={styles.titulo}>
                Príncipe da Paz
            </Text>

            <Text style={styles.artista}>
                Colo de Deus
            </Text>

            <View style={styles.reproduzindo}>
                <IonIcons
                    name="radio"
                    size={20}
                    color="#22D3EE"
                />
                <Text style={styles.textoReproduzindo}>
                    Tocando Agora
                </Text>
            </View>

            <TouchableOpacity style={styles.favorito}>
                <IonIcons
                    name="heart"
                    size={30}
                    color="#7B2CBF"
                />
            </TouchableOpacity>

            <View style={styles.controles}>

                <TouchableOpacity>
                    <IonIcons
                        name="play-skip-back"
                        size={40}
                        color="#FFFFFF"
                    />
                </TouchableOpacity>

                <TouchableOpacity>
                    <IonIcons
                        name="pause-circle"
                        size={70}
                        color="#22D3EE"
                    />
                </TouchableOpacity>

                <TouchableOpacity>
                    <IonIcons
                        name="play-skip-forward"
                        size={40}
                        color="#FFFFFF"
                    />
                </TouchableOpacity>

            </View>

        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#121212',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },

    capa: {
        width: 280,
        height: 280,
        borderRadius: 20,
        marginBottom: 25,
    },

    titulo: {
        fontSize: 28,
        color: '#FFF',
        fontWeight: 'bold',
    },

    artista: {
        fontSize: 18,
        color: '#22D3EE',
        marginTop: 5,
    },

    reproduzindo: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 20,
    },

    textoReproduzindo: {
        color: '#22D3EE',
        marginLeft: 8,
        fontWeight: 'bold',
    },

    favorito: {
        marginTop: 20,
    },

    controles: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 40,
        width: '80%',
        justifyContent: 'space-around',
    },
});