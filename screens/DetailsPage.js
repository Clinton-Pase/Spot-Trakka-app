import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import BottomBar from '../components/bottomBar';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScrollView, RefreshControl } from 'react-native';
import { useState } from 'react';
import { useColorScheme } from 'react-native';

const lightTheme = {
    background: '#fff',
    card: '#10103b',
    text: '#fff',
    header: '#10103b',
    bar:'#10103b',
    tab: '#fff',
    tabActive: '#81cafa',
    border: '#1e293b'
};

const darkTheme = {
    background: '#0f172a',
    card: '#fff',
    text: '#1e293b',
    header:'#fff',
    bar:'#ba0f0f',
    tab: '#1e293b',
    tabActive: '#81cafa',
    border: '#1e293b'
};

export default function DetailsScreen({ navigation }) {

  const colorScheme = useColorScheme();
  const darkMode = colorScheme === 'dark';
  const theme = darkMode ? darkTheme : lightTheme;

  const riders = [
    {
      id: 1, name: 'Omotayo Akin',
      status: 'Pickup',
      location: '4 Rick lane,Ogudu,Lagos',
      time: '10 mins away',
    },

    {
      id: 2, name: 'Augustus Oli',
      status: 'On route',
      location: '4 Rick lane,Ogudu,Lagos',
      time: '15 mins away',
    },

    {
      id: 3, name: 'Yakubu Jubril',
      status: 'Pickup',
      location: '4 Rick lane,Ogudu,Lagos',
      time: '20 mins away',
    },

    {
      id: 4, name: 'Akpan Ufong',
      status: 'On route',
      location: '4 Rick lane,Ogudu,Lagos',
      time: '30 mins away',
    },
  ];


  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = () => {
    setRefreshing(true);

    setTimeout(() => {
      setRefreshing(false);
    }, 1500); // simulate loading
  };



  return (
    <View style={{ flex: 1, padding: 20, backgroundColor: '#fff' }}>

      <SafeAreaView style={{ flex: 1 }}>

        <ScrollView
          contentContainerStyle={{ padding: 16 }}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
        >
          <View style={styles.headerRow}>
            <TouchableOpacity onPress={() => navigation.navigate('Home')}>
              <Text style={styles.header}>Trakka</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.signOut}>
              <Text style={styles.button}>Sign out</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.title}>Active Deliveries</Text>

          {riders.length === 0 ? (
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>
                No active deliveries right now
              </Text>
            </View>
          ) : (riders.map((rider) => (
            <View key={rider.id} style={styles.itemRow}>

              <Ionicons name="person-circle" size={42} color="#94FA81" />

              <View style={{ flex: 1, marginLeft: 12 }}>

                {/* Top Row */}
                <View style={styles.topRow}>
                  <Text style={[styles.name, { flex: 1 }]} numberOfLines={1}>{rider.name}</Text>

                  <View style={styles.statusRow}>
                    <Ionicons
                      name={rider.status === 'Pickup' ? 'checkmark-circle' : 'navigate-circle'}
                      size={16}
                      color={rider.status === 'Pickup' ? '#22c55e' : '#ea0808'}
                    />

                    <Text style={styles.statusText}>
                      {rider.status}
                    </Text>
                  </View>
                </View>

                {/* Location */}
                <Text style={styles.location} numberOfLines={1} >{rider.location}</Text>

                {/* Time */}
                <Text style={styles.time}>{rider.time}</Text>

              </View>

              {/* Action Icon */}
              <TouchableOpacity style={styles.callButton} activeOpacity={0.7}>
                <Ionicons name="call" size={26} color="#fff" />
              </TouchableOpacity>

            </View>
          ))
          )}
        </ScrollView>

        <BottomBar navigation={navigation} current="Details" />
      </SafeAreaView>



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
    fontSize: 26,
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

  title: {
    color: '#081A3D',
    fontSize: 25,
    fontWeight: 500,
    marginBottom: 20,
  },

  itemRow: {
    flexDirection: 'row',
    alignItems: 'space-between',
    backgroundColor: '#10103b',
    padding: 15,
    borderRadius: 10,
    marginBottom: 12,

  },

  name: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 700,
  },
  time: {
    color: '#94FA81',
    marginTop: 3,
    fontSize: 12,
  },

  statusRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginLeft: 10,
  },

  statusText: {
    marginLeft: 5,
    fontSize: 10,
    color: '#ffffff',
    marginHorizontal: 23,

  },
  location: {
    color: '#fff',
    marginTop: 3,
    fontSize: 13,
    fontWeight: 400,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  callButton: {
    marginLeft: 10,
    width: 50,
    borderRadius: 20,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 50,
  },

  emptyText: {
    color: '#011a3d',
    fontSize: 24,
    marginTop: 20,
  },

});