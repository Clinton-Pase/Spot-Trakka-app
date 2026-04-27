import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useState } from 'react';
import { auth } from '../firebaseConfig';
import { Ionicons } from '@expo/vector-icons';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';
import { useFonts, Montserrat_400Regular,Montserrat_300Light, Montserrat_700Bold } from '@expo-google-fonts/montserrat';


const lightTheme = {
    background: '#fff',
    text: '#081A3D',
    header: '#081A3D',
    subHeader: '#081A3D',
    textLogin: '#081A3D',
   
};

const darkTheme = {
    background: '#000',
    text: '#fff',
    header: '#fff',
    subHeader: '#fff',
    textLogin: '#fff',

};




export default function AuthScreen({ navigation }) {

  const [isLogin, setIsLogin] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const theme = darkMode ? darkTheme : lightTheme;

  const handleAuth = async () => {
    try {
      if (isLogin) {
        await signInWithEmailAndPassword(auth, email, password);
      } else {
        await createUserWithEmailAndPassword(auth, email, password);
      }

      Alert.alert('Success', isLogin ? 'Login successful' : 'Account created successfully', [
        {
          text: 'OK',
          onPress: () => navigation.replace('Home'),
        },
      ]);
    } catch (error) {
      console.log(error);
      Alert.alert('Error', error.message);
    }
  };


  const [fontsLoaded] = useFonts({
    Montserrat_400Regular,
    Montserrat_700Bold,
    Montserrat_300Light,
  });

  if (!fontsLoaded) {
    return null; // wait till font loads
  }


  return (
   <View style={{ flex: 1, justifyContent: 'center', padding: 20, backgroundColor: theme.background }}>
  
    <TouchableOpacity onPress={() => setDarkMode(!darkMode)}
                    style={styles.themeHolder} activeOpacity={0.7}>
                    <Ionicons
                        name={darkMode ? "sunny" : "moon"}
                        size={29}
                        color={darkMode ? '#fff' : '#140c4a'}
                    />
                </TouchableOpacity>


  <View style={styles.logoContainer}>
  <Text style={[styles.logo,  { color: theme.header }]}>
Trakka</Text>

<Text style={[styles.subHeader, { color: theme.subHeader }]}>
Delivery Tracking made easy!
</Text>
</View>
   
      <Text style={[styles.textLogin, { color: theme.text }]}>
        {isLogin ? 'Login' : 'Sign Up'}
      </Text>

      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        placeholderTextColor={darkMode ? '#fff' : '#081A3D'}
        style={{
          borderWidth: 1,
          borderRadius: 4,
          padding: 10,
          fontWeight: '500',
          marginBottom: 10,
          color: theme.text,
          borderColor: darkMode ? '#ffffff' : '#030303'
        }}
      />

      <TextInput
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        placeholderTextColor={darkMode ? '#fff' : '#081A3D'}
        style={{
          borderWidth: 1,
          padding: 10,
          borderRadius: 4,
          fontWeight: '500',
          marginBottom: 20,
          color: theme.text,
          borderColor: darkMode ? '#ffffff' : '#030303',
        }}
      />

      <TouchableOpacity
        onPress={handleAuth}
        style={{ backgroundColor: '#081A3D', padding: 15 }}
      >
        <Text style={{ color: '#fff', textAlign: 'center', fontFamily: 'Montserrat_400Regular', fontSize: 16, fontWeight: '400'  }}>
          {isLogin ? 'Login' : 'Create Account'}
        </Text>
      </TouchableOpacity>

      {/* TOGGLE */}
      <TouchableOpacity onPress={() => setIsLogin(!isLogin)}>
        <Text style={[styles.textWarn, { color: theme.text }]}>
          {isLogin
            ? "Don't have an account? Sign Up"
            : "Already have an account? Login"}
        </Text>
      </TouchableOpacity>

      


    </View>
  );
}

const styles = StyleSheet.create({
  logo: {
    fontSize: 48,
    fontWeight: '400',
    fontFamily: 'Montserrat_400Regular',
    color: '#081A3D',
    textAlign: 'center',
    marginBottom: 20,
  },
  logoContainer: {
    marginBottom: 50,
  },
themeHolder: {
        position: 'absolute',
        top: 90,
        right: 40,
        backgroundColor: '#838485',
        padding: 10,
        borderRadius: 25,
    },
    subHeader: {
      textAlign: 'center',
      fontSize: 22,
      fontFamily: 'Montserrat_300Light',
    fontWeight: '300',},

    textLogin: {
      fontSize: 22,
      fontWeight: '400',
      marginBottom: 20,
      textAlign: 'center',
      fontFamily: 'Montserrat_400Regular',
    },
    textWarn: {
      marginTop: 18,
      fontWeight: '700',
      textAlign: 'center',
        fontFamily: 'Montserrat_700Bold',
    }
});

