import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function BottomBar({ navigation, current }) {
  return (

      <View style={styles.headerRow}>
                        <Text style={styles.header}>Trakka</Text>
                        <TouchableOpacity style={styles.signOut}>
                            <Text style={styles.button}>Sign out</Text>
                        </TouchableOpacity>
                    </View>

);

}

const styles = StyleSheet.create({
   

    headerRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },

    header: {
        color: '#081A3D',
        fontSize: 30,
        fontWeight: 'bold',
    },
    signOut: {
        backgroundColor: '#001848',
        paddingHorizontal: 12,
        paddingVertical: 10,
        borderRadius: 4

    },

    button: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '800',

    },
});