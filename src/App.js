import AsyncStorage from '@react-native-async-storage/async-storage';
import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context';
import * as SplashScreen from 'expo-splash-screen';
import { Alert, StyleSheet, Platform } from 'react-native';
import { useEffect, useState } from 'react';
import { useFonts } from 'expo-font';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';


import MainApp from './main/MainApp';
import Auth from './auth/Auth';

export default function App() {
    const [loggedIn, setLoggedIn] = useState(false);
    const [loaded, error] = useFonts({
        'Eunomia-Bold': require('../assets/fonts/Eunomia-Bold.otf'),
        'Satoshi': require('../assets/fonts/Satoshi-Variable.ttf'),
        'Satoshi-Regular': require('../assets/fonts/Satoshi-Regular.otf'),
    });

    const checkLoggedIn = async () => {
        const token = await AsyncStorage.getItem("AuthToken");
        const username = await AsyncStorage.getItem("Username");

        /* Use fetch to api to check AuthToken */
        if(token !== null && username !== null) {
            fetch('https://devweb2025.cis.strath.ac.uk/cgb23164-nodejs/api/users/a/login', {
                method: "POST",
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    "username": username,
                    "token": token
                })
            })
            .then(async resp => {
                if(resp.ok) {
                    setLoggedIn(true);
                    const data = await resp.json();
                    await AsyncStorage.multiSet([
                        ["AuthToken", data.token],
                        ["Username", username]
                    ]);
                    console.log(await AsyncStorage.getItem("AuthToken"));
                }

                // Just for testing
                else {
                    Alert.alert("No token and/or username found, log in manually");
                    setLoggedIn(false);
                }
            })
            .catch(() => {
                Alert.alert("Error", "An error occurred whilst trying to log you in, please log in manually");
            });
        }
    }

    useEffect(() => {
        if(loaded || error) {
            SplashScreen.hideAsync();
        }
    }, [loaded, error]);

    useEffect(() => {
        checkLoggedIn();
    }, []);

    if(!loaded && !error) {
        return null;
    }

    return(
        <SafeAreaProvider>
            <SafeAreaView style={[styles.safe, Platform.OS === "ios" ? styles.ios : styles.android]}>
                {loggedIn ? (
                    <MainApp login={setLoggedIn} />
                    ) : (
                    <Auth login={setLoggedIn} />
                )}
            </SafeAreaView>
        </SafeAreaProvider>
    );
}

const styles = StyleSheet.create({
    safe: {
        flex:1,
        backgroundColor: "#14161B",
    },
    ios:{
        paddingTop:hp("0%"),
    },
    android: {

    }
})