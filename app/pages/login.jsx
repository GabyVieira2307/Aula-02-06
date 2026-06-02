import { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    StyleSheet,
    TouchableOpacity
} from 'react-native';

export default function Login({ navigation }) {

    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');

    return (
        <View style={styles.container}>

            <Text style={styles.titulo}>
                🎵 Melodify
            </Text>

            <Text style={styles.subtitulo}>
                Insira seus dados para efetuar o login e ter acesso ao universo da música
            </Text>

            <TextInput
                style={styles.input}
                placeholder="Insira seu email"
                placeholderTextColor="#888"
                value={email}
                onChangeText={setEmail}
            />

            <TextInput
                style={styles.input}
                placeholder="*****"
                placeholderTextColor="#888"
                value={senha}
                onChangeText={setSenha}
                secureTextEntry
            />

            <TouchableOpacity
                style={styles.botao}
                onPress={() => navigation.replace('Principal')}
            >
                <Text style={styles.textoBotao}>
                    Login
                </Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={styles.botaoCadastro}
                onPress={() => navigation.navigate('Registro')}
            >
                <Text style={styles.textoCadastro}>
                    Criar Conta
                </Text>
            </TouchableOpacity>

        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        padding: 24,
        backgroundColor: '#121212',
    },

    titulo: {
        fontSize: 36,
        fontWeight: 'bold',
        color: '#00E5FF',
        textAlign: 'center',
        marginBottom: 10,
    },

    subtitulo: {
        fontSize: 16,
        color: '#B0B0B0',
        textAlign: 'center',
        marginBottom: 35,
        lineHeight: 22,
    },

    input: {
        backgroundColor: '#1E1E1E',
        borderWidth: 1,
        borderColor: '#7B2CBF',
        borderRadius: 15,
        padding: 15,
        marginBottom: 16,
        fontSize: 16,
        color: '#FFF',
    },

    botao: {
        backgroundColor: '#7B2CBF',
        padding: 16,
        borderRadius: 15,
        alignItems: 'center',
        marginTop: 10,
        elevation: 8,
    },

    textoBotao: {
        color: '#FFF',
        fontSize: 17,
        fontWeight: 'bold',
    },

    botaoCadastro: {
        marginTop: 20,
        alignItems: 'center',
    },

    textoCadastro: {
        color: '#00E5FF',
        fontSize: 16,
        fontWeight: 'bold',
    },
});