import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createDrawerNavigator } from '@react-navigation/drawer';
import IonIcons from '@expo/vector-icons/Ionicons';

// páginas
import Login from '../pages/login';
import Favoritos from '../pages/favoritos';
import Musicas from '../pages/musicas';
import Registro from '../pages/registro';
import Player from '../pages/player';
import Inicio from '../pages/inicio';

// navegadores
const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();
const Draw = createDrawerNavigator();

function Tabs() {
    return (
        <Tab.Navigator
            screenOptions={({ route }) => ({
                headerShown: true,
                tabBarActiveTintColor: '#00E5FF',
                tabBarInactiveTintColor: '#777',
                tabBarStyle: {
                    backgroundColor: '#121212',
                },

                tabBarIcon: ({ color, size, focused }) => {
                    let iconName = 'ellipse-outline';

                    if (route.name === 'Favoritos') {
                        iconName = focused
                            ? 'heart'
                            : 'heart-outline';
                    }

                    if (route.name === 'Músicas') {
                        iconName = focused
                            ? 'musical-notes'
                            : 'musical-notes-outline';
                    }

                    return (
                        <IonIcons
                            name={iconName}
                            size={size}
                            color={color}
                        />
                    );
                },
            })}
        >
            <Tab.Screen
                name="Favoritos"
                component={Favoritos}
            />

            <Tab.Screen
                name="Músicas"
                component={Musicas}
            />
        </Tab.Navigator>
    );
}

function MenuSuperior() {
    return (
        <Draw.Navigator
            screenOptions={({ route }) => ({
                headerShown: true,
                drawerActiveTintColor: '#00E5FF',
                drawerInactiveTintColor: '#777',

                drawerIcon: ({ color, size, focused }) => {
                    let iconName = 'ellipse-outline';

                    if (route.name === 'Início') {
                        iconName = focused
                            ? 'home'
                            : 'home-outline';
                    }

                    if (route.name === 'Favoritos') {
                        iconName = focused
                            ? 'heart'
                            : 'heart-outline';
                    }

                    if (route.name === 'Músicas') {
                        iconName = focused
                            ? 'musical-notes'
                            : 'musical-notes-outline';
                    }

                    if (route.name === 'Tocando Agora') {
                        iconName = focused
                            ? 'play-circle'
                            : 'play-circle-outline';
                    }

                    return (
                        <IonIcons
                            name={iconName}
                            size={size}
                            color={color}
                        />
                    );
                },
            })}
        >
            <Draw.Screen
                name="Início"
                component={Inicio}
            />

            <Draw.Screen
                name="Favoritos"
                component={Favoritos}
            />

            <Draw.Screen
                name="Músicas"
                component={Musicas}
            />

            <Draw.Screen
                name="Tocando Agora"
                component={Player}
            />
        </Draw.Navigator>
    );
}

export default function Rotas() {
    return (
        <Stack.Navigator>
            <Stack.Screen
                name="Login"
                component={Login}
                options={{ headerShown: false }}
            />

            <Stack.Screen
                name="Registro"
                component={Registro}
                options={{ headerShown: false }}
            />

            <Stack.Screen
                name="Principal"
                component={MenuSuperior}
                options={{ headerShown: false }}
            />
        </Stack.Navigator>
    );
}