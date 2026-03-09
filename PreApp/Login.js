import { useState } from 'react';
import * as Crypto from 'expo-crypto';
import gs from '../GlobalStyles';
import { View, Text, StyleSheet, Pressable, TextInput, Alert } from 'react-native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Icon from '../assets/Icon';

export default function Login(props) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = async () => {
        try {
            /* email or password are empty throw back before touching api */
            if(!email || !password) {
                console.log("Missing one or both fields");
                Alert.alert("Login Error","Inputs cannot be empty, try again.")
            }

            else {
                /*
                 Call api attempt to log in, if response 200 log them
                 in use props.login(true) to put them in the main app, i think
                */

                // Fetch example response on OK { status: 200, user: "silas2", token: "e75c4d8e-0d4c-4a2c-b735-b4b2b997d645" }
                await fetch('https://devweb2025.cis.strath.ac.uk/cgb23164-nodejs/api/users/m/login', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        'email': email,
                        'password': await Crypto.digestStringAsync(Crypto.CryptoDigestAlgorithm.SHA256, password)
                    })
                })
                    .then(async resp => {
                        if(resp.ok) {
                            const data = await resp.json();

                            await AsyncStorage.multiSet([
                                ["AuthToken", data.token],
                                ["Username", data.user]
                            ]);
                            props.login(true)
                        }

                        else {
                            switch(resp.status) {
                                case 400:
                                    Alert.alert("Missing", "One or more fields are missing");
                                    break;

                                case 403:
                                    Alert.alert("Incorrect", "Email or password is incorrect");
                                    break;

                                case 500:
                                    Alert.alert("Server Error", "An internal server error occurred whilst trying to log you in, please try again in a bit");
                                    break;

                                default:
                                    Alert.alert("Error", "An unknown error occurred whilst trying to log you in");
                                    break;
                            }
                        }

                    })
                    .catch(e => {
                        Alert.alert("Error","An error occurred whilst trying to log you in\n" + e);
                    });
            }
        }

        catch(err) {
            console.log("ERROR: " + err);
        }
    }

    return(
        <View style={[gs.bg,styles.container]}>
            <View style={styles.backContainer}>
                <Pressable onPress={() => props.navigate("Splash")}>
                    <Text style={[gs.header,styles.back]}>
                        <Icon.Close />
                    </Text>
                </Pressable>
            </View>

            <View style={styles.mainContainer}>
                <View style={styles.info}>
                    <Text style={[gs.header,styles.main]}>Login</Text>
                    <Text style={[gs.subtitle,styles.secondary]}>Continue where you left off...</Text>
                </View>

                <View style={styles.form}>
                    <View>
                        <Text style={[gs.subtitle,styles.formLabel]}>Email</Text>
                        <TextInput style={[gs.input,gs.header,styles.input]} placeholder="silas.breakdown@mech.com" 
                        placeholderTextColor="#E6E1D9CC"  keyboardType='email-address' value={email} onChangeText={setEmail}/>
                    </View>

                    <View>
                        <Text style={[gs.subtitle,styles.formLabel]}>Password</Text>
                        <TextInput style={[gs.input,gs.header,styles.input]} placeholder="••••••••••"
                        placeholderTextColor="#E6E1D9CC" secureTextEntry={true} autoCapitalize='none' value={password} onChangeText={setPassword}/>
                    </View>

                    <Pressable style={[gs.accent,styles.button]} onPress={handleLogin}>
                        <Text style={[gs.header,styles.buttonText]}>Login</Text>
                    </Pressable>
                </View>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container:{
        flex:1,
    },
    back: {
        fontSize: hp('5%'),
    },
    backContainer: {
        paddingHorizontal: wp('2.5%'),
        flex:1,
    },
    mainContainer: {
        justifyContent:"flex-start",
        alignItems: "center",
        flex:6,
        gap: hp('7.5%'),
    },
    main: {
        fontFamily: "Satoshi",
        fontSize: hp('5%'),
        textAlign: "center",
    },
    secondary: {
        fontFamily: "Satoshi-Regular",
        fontSize: hp('2%'),
        textAlign: "center",
    },
    button: {
        paddingHorizontal:wp('2%'),
        paddingVertical:hp('1%'),
        borderRadius:hp('0.75%'),
        alignItems:"center",
    },
    form: {
        width:wp('90%'),
        gap: hp('5%')
    },
    buttonText: {
        fontFamily: "Satoshi",
        fontSize: hp('3%'),
        textAlign: "center",
    },
    formLabel: {
        fontFamily: "Satoshi-Regular",
        fontSize: hp('2.5%'),
    },
    input:{
        borderRadius: hp('1%'),
        height: hp('5%'),
        fontSize: hp('1.75%'),
    },
    message: {
        alignItems:"center",
        justifyContent: "center",
        backgroundColor:"#ef7272cc",
        height:hp('5%'),
        width:wp('90%'),
        borderRadius: hp('2%'),
    },
    messageContainer: {
        justifyContent:"flex-end",
        alignItems: "center",
        flex:1,
        gap: hp('10%'),
    }
});