import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import BottomBar from '../components/bottomBar';
import { Ionicons } from '@expo/vector-icons';
import { Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScrollView, RefreshControl } from 'react-native';
import { useState } from 'react';


export default function DetailsScreen({ navigation }) {

  const deliveries = [


  ];

  const grouped = {
    Today: deliveries.filter(item => item.group === 'Today'),
    Earlier: deliveries.filter(item => item.group === 'Yesterday'),
  };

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
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
        >
          <View style={styles.headerRow}>
            <TouchableOpacity onPress={() => navigation.navigate('Home')}>
              <Text style={styles.header}>Trakka</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.signOut} activeOpacity={0.6}>
              <Text style={styles.button}>Sign out</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.title}>Completed Delivery History</Text>
          <Text style={styles.text}> Today</Text>

          {/* TODAY */}

          {grouped.Today.length === 0 ? (
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>
                No deliveries right now
              </Text>
            </View>
          ) : (grouped.Today.map((item) => (
            <View key={item.id} style={styles.itemRow}>
              <Ionicons name="checkmark-done" size={36} color="#94FA81" />

              <View style={{ flex: 1, marginLeft: 12 }}>
                <Text style={styles.name}>{item.name}</Text>

                <Text style={styles.location} numberOfLines={1}>
                  {item.location}
                </Text>

                <Text style={styles.time}>{item.time}</Text>
              </View>
            </View>
          ))
          )}

          {/* EARLIER */}
          <Text style={styles.sectionTitle}>Yesterday</Text>
          {grouped.Earlier.length === 0 ? (
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>
                No deliveries made yesterday
              </Text>
            </View>
          ) : (grouped.Earlier.map(item => (
            <View key={item.id} style={styles.itemRow}>
              <Ionicons name="checkmark-done" size={36} color="#22c55e" />

              <View style={{ flex: 1, marginLeft: 12 }}>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.location}>{item.location}</Text>
                <Text style={styles.time}>{item.time}</Text>
              </View>
            </View>
          ))
          )}

        </ScrollView>


        <BottomBar navigation={navigation} current="Completed" />

      </SafeAreaView>

    </View>
  );
}

const styles = StyleSheet.create({

  title: {
    color: '#081A3D',
    fontSize: 26,
    fontWeight: 500,
    marginBottom: 20,
  },
  text: {
    color: '#081A3D',
    marginTop: 10,
    marginBottom: 10,
    fontSize: 18,
    fontWeight: '5 00',
  },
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
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#081A3D', // darker, calmer
    borderRadius: 10,
    marginBottom: 10,
    padding: 14,
  },

  time: {
    color: '#94FA81',
    marginTop: 4,
    fontSize: 12,
  },

  location: {
    color: '#ffffff',
    marginTop: 4,
    fontSize: 14,
  },
  name: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '500',
  },
  sectionTitle: {
    color: '#081A3D',
    fontSize: 18,
    marginBottom: 8,
    marginTop: 10,
    fontWeight: '500',
  },
  text: {
    fontWeight: 500,
    marginBottom: 10,
    fontSize: 18,
  },
});