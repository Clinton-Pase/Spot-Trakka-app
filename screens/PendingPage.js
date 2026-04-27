import { View, Text, StyleSheet, TouchableOpacity, } from 'react-native';
import BottomBar from '../components/bottomBar';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScrollView, RefreshControl } from 'react-native';
import { useState } from 'react';


export default function DetailsScreen({ navigation }) {

  const pending = [
    {
      id: 1,
      name: 'Yakubu Giwa',
      issue: 'Delayed delivery',
      location: 'Ikeja, Lagos',
    },
    {
      id: 2,
      name: 'Abel Ummuel',
      issue: 'Customer unreachable',
      location: 'Victoria Island, Lagos',
    },
    {
      id: 3,
      name: 'Bridget Eze',
      issue: 'Customer unreachable',
      location: 'Surulere, Lagos',
    },
    {
      id: 4,
      name: 'Zubairu Musa',
      issue: 'Heavy traffic',
      location: 'Festac, Lagos',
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

      <SafeAreaView style={{ flex: 1, }}>

        <ScrollView
          contentContainerStyle={{ padding: 16 }}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
        >

          {/* Header */}
          <View style={styles.headerRow}>
            <TouchableOpacity onPress={() => navigation.navigate('Home')}>
              <Text style={styles.header}>Trakka</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.signOut} activeOpacity={0.6}>
              <Text style={styles.button}>Sign out</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.title}>Pending Issues</Text>
          {pending.length === 0 ? (
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>
                No Pending Issues right now
              </Text>
            </View>
          ) : (pending.map(item => (
            <View key={item.id} style={styles.itemRow}>

              <Ionicons name="alert-circle" size={36} color="#ef4444" />

              <View style={styles.content}>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.issue}>{item.issue}</Text>
                <Text style={styles.location} numberOfLines={1}>
                  {item.location}
                </Text>
              </View>

              <TouchableOpacity style={styles.callButton} activeOpacity={0.7}>
                <Ionicons name="call" size={22} color="#ef4444" />
              </TouchableOpacity>

            </View>
          ))
          )}

        </ScrollView>

        <BottomBar navigation={navigation} current="Pending" />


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
    paddingHorizontal: 16,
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
    fontSize: 26,
    fontWeight: 500,
    marginBottom: 20,
  },
  text: {
    color: '#ffffff',
    marginTop: 10,
  },
  issue: {
    color: '#ef4444',
    marginTop: 4,
    fontSize: 13,
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#01043a',
    padding: 14,
    borderRadius: 10,
    marginBottom: 12,
  },

  content: {
    flex: 1,           // 🔥 THIS pushes button to the far right
    marginLeft: 12,
  },

  callButton: {
    padding: 12,
    borderRadius: 30,
    backgroundColor: '#ffffff',
    marginLeft: 10,
  },
  name: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 700,
  },
  location: {
    color: '#ffffff',
    marginTop: 4,
    fontSize: 14,
  },
  resolveText: {
    color: '#fff',
    fontSize: 12,
  },
});