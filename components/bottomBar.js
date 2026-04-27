import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function BottomBar({ navigation, current, theme }) {
  return (
    <View style={[styles.bottomBar,{ backgroundColor:theme.bar }]}>
      
      <TouchableOpacity onPress={() => navigation.navigate('Home')}>
        <Text style={[current === 'Home' ? styles.tabActive :{},{color: current ==='Home' ? theme.tabActive : theme.barText}]}>
          Home
        </Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate('Details')}>
        <Text style={[current === 'Details' ? styles.tabActive :{},{color: current ==='Details' ? theme.tabActive : theme.barText}]}>
          Active
        </Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate('Completed')}>
        <Text style={[current === 'Completed' ? styles.tabActive :{},{color: current ==='Completed' ? theme.tabActive : theme.barText}]}>
          Completed
        </Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate('Pending')}>
        <Text style={[current === 'Pending' ? styles.tabActive :{},{color: current ==='Pending' ? theme.tabActive : theme.barText}]}>
          Pending
        </Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  bottomBar: {
   flexDirection: 'row',
  justifyContent: 'space-around',
  paddingVertical: 20,
  borderTopWidth: 1,
  borderTopColor: '#1e293b',

  borderRadius:3,
  },
tab: {
  color: '#fff',
},

tabActive: {
  color: '#48cfd3',
  fontWeight: 'bold',
  
},

});