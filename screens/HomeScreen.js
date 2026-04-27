import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import BottomBar from '../components/bottomBar';
import navBar from '../components/navBar';
import { Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScrollView, RefreshControl } from 'react-native';
import { useState } from 'react';
import { signOut } from 'firebase/auth';
import { auth } from '../firebaseConfig';


const lightTheme = {
    background: '#fff',
    card: '#10103b',
    text: '#fff',
    header: '#10103b',
    bar: '#10103b',
    barText: '#fff',
    tabActive: '#81cafa',
};

const darkTheme = {
    background: '#000',
    card: '#fff',
    text: '#1e293b',
    header: '#fff',
    bar: '#ffffff',
    barText: '#081A3D',
    tabActive: '#040daf',
};




export default function HomeScreen({ navigation }) {


    //refresh logic
    const [refreshing, setRefreshing] = useState(false);

    const onRefresh = () => {
        setRefreshing(true);

        setTimeout(() => {
            setRefreshing(false);
        }, 1500); // simulate loading
    };
    ///darkmode logic
    const [darkMode, setDarkMode] = useState(false);

    const theme = darkMode ? darkTheme : lightTheme;

    return (
        <View style={{ flex: 1, padding: 20, backgroundColor: theme.background }}>

            <SafeAreaView style={{ flex: 1, backgroundColor: theme.background }}>

                <ScrollView
                    contentContainerStyle={{ padding: 6, flexGrow: 1, }}
                    refreshControl={
                        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
                    }
                >

                    {/* Header */}
                    <View style={styles.headerRow}>
                        <TouchableOpacity onPress={() => navigation.navigate('Home')}>
                            <Text style={[styles.header, { color: theme.header }]}>Trakka</Text>
                        </TouchableOpacity>


                        <TouchableOpacity
                            onPress={async () => {
                                await signOut(auth);
                                navigation.replace('Auth');
                            }}
                            style={[styles.signOut, { backgroundColor: darkMode ? '#fff' : '#001848' }]}>
                            <Text style={[styles.signOut, { color: theme.text }]}>
                                Sign out
                            </Text>
                        </TouchableOpacity>
                    </View>

                    {/* Card1 */}
                    <TouchableOpacity style={[styles.card, { backgroundColor: theme.card }]} activeOpacity={0.7}
                        onPress={() => navigation.navigate('Details')}>
                        <View style={styles.cardRow}>
                            <Ionicons name="bicycle" size={38} color={darkMode ? '#000' : '#fff'} />

                            <View style={{ marginLeft: 13 }}>
                                <Text style={[styles.cardTitle, { color: theme.text }]}>Active Deliveries</Text>
                                <Text style={[styles.cardValue, { color: theme.text }]}>3 Riders</Text>
                            </View>
                        </View>
                    </TouchableOpacity>

                    {/* Card2 */}
                    <TouchableOpacity style={[styles.card, { backgroundColor: theme.card }]} activeOpacity={0.7}
                        onPress={() => navigation.navigate('Completed')}>
                        <View style={styles.cardRow}>
                            <Ionicons name="checkmark-done" size={38} color={darkMode ? '#000' : '#fff'} />
                            <View style={{ marginLeft: 13 }}>
                                <Text style={[styles.cardTitle, { color: theme.text }]}>Completed Today</Text>
                                <Text style={[styles.cardValue, { color: theme.text }]}>12 Orders</Text>
                            </View>
                        </View>
                    </TouchableOpacity>

                    {/* Card3 */}
                    <TouchableOpacity style={[styles.card, { backgroundColor: theme.card }]} activeOpacity={0.7}
                        onPress={() => navigation.navigate('Pending')}>
                        <View style={styles.cardRow}>
                            <Ionicons name="time" size={38} color={darkMode ? '#000' : '#fff'} />
                            <View style={{ marginLeft: 13 }}>
                                <Text style={[styles.cardTitle, { color: theme.text }]}>Pending Orders</Text>
                                <Text style={[styles.cardValue, { color: theme.text }]}>5 Orders</Text>
                            </View>
                        </View>
                    </TouchableOpacity>


                </ScrollView>




                <TouchableOpacity onPress={() => setDarkMode(!darkMode)}
                    style={styles.themeHolder} activeOpacity={0.7}>
                    <Ionicons
                        name={darkMode ? "sunny" : "moon"}
                        size={32}
                        color={darkMode ? '#fff' : '#140c4a'}
                    />
                </TouchableOpacity>




                <BottomBar theme={theme} navigation={navigation} current="Home" />


            </SafeAreaView>

            {/*Botton bar*/}


        </View>

    );
}

const styles = StyleSheet.create({


    headerRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 40,
    },

    header: {
        color: '#081A3D',
        fontSize: 26,
        fontWeight: 'bold',

    },
    signOut: {
        color: '#fff',
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 4,
        fontWeight: 500,

    },

    button: {
        color: '#fff',
        fontSize: 10,
        fontWeight: '800',

    },
    rightHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12, // 🔥 clean spacing
    },

    card: {
        backgroundColor: '#10103b',
        padding: 20,
        borderRadius: 12,
        marginBottom: 15,
    },

    cardRow: {
        flexDirection: 'row',
        alignItems: 'center',

    },

    cardTitle: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 20,
    },

    cardValue: {
        color: '#fff',
        fontSize: 18,
        marginTop: 5,
    },
    bottomBar: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        paddingVertical: 17,
        marginTop: 208,
        borderTopWidth: 1,
        borderTopColor: '#1e293b',
        backgroundColor: '#10103b',
        borderRadius: 3,
    },

    tab: {
        color: '#fff',
    },


    themeHolder: {
        position: 'absolute',
        bottom: 140,
        right: 20,
        backgroundColor: '#838485',
        padding: 10,
        borderRadius: 25,
    },

});