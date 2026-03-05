import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import gs from './GlobalStyles';
import { SafeAreaView } from 'react-native-safe-area-context';
import PreApp from './PreApp/PreApp';
import MainApp from './MainApp/MainApp';
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';

export default function App() {

  const [loggedIn, setLoggedIn] = useState(false);
  const [loaded, error] = useFonts({
    'Eunomia-Bold': require('./assets/fonts/Eunomia-Bold.otf'),
    'Satoshi': require('./assets/fonts/Satoshi-Variable.ttf'),
    'Satoshi-Regular': require('./assets/fonts/Satoshi-Regular.otf'),
  });

  const checkLoggedIn = async () => {
    const token = await AsyncStorage.getItem("AuthToken");
    
    /* Use fetch to api to check AuthToken */
    if(token !== null){
    /*
    const response = await fetch(``);
    const json = await response.json();
    // Use response code for stuff
    // If 200 let in setLoggedIn(true);

    // Otherwise popup maybe? or something saying they need to log in
    */
      setLoggedIn(true);
    } else{
      console.log("Here");
    }
  }

  useEffect(() => {
    if (loaded || error){
      SplashScreen.hideAsync();
    }
  },[loaded,error]);

  useEffect(() => {
    checkLoggedIn();
  });

  if(!loaded && !error){
    return null;
  }

  return (
      <SafeAreaView style={styles.safe}>
        {loggedIn ? (
          <MainApp />
        ) : (
          <PreApp />
        )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex:1,
    backgroundColor: "#14161B",
  }
})
