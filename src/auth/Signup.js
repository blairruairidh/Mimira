import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { View, Text, TextInput, Pressable, StyleSheet, Alert, Keyboard, TouchableWithoutFeedback } from 'react-native';
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Crypto from 'expo-crypto';
import { useState, useRef } from 'react';

import gs from '../util/GlobalStyles';
import * as Icon from '../util/Icon';

export default function Signup(props) {
    const [email, setEmail] = useState("");
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [working, setWorking] = useState(false);
    const ignoreDismiss = useRef(false);

    const handleSignup = async () => {
        setWorking(true);
        const regex = /[a-zA-Z0-9_.-]+/;

        if(!email || !username || !password || !confirmPassword) {
            Alert.alert("Signup Error","Inputs cannot be empty, please try again.");
        }

        else if(!regex.test(username)) {
            Alert.alert("Signup Error","Username can only contain a-z, A-Z, 0-9, _, ., and -");
        }

        else if(username.length > 18){
            Alert.alert("Signup Error", "Usernames have to be less than or equal to 18 characters long");
        }

        else if(password !== confirmPassword) {
            Alert.alert("Signup Error", "Passwords must match, please try again.");
        }

        else {
            await fetch('https://devweb2025.cis.strath.ac.uk/cgb23164-nodejs/api/users/signup', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    'email': email,
                    'username': username,
                    'password': await Crypto.digestStringAsync(Crypto.CryptoDigestAlgorithm.SHA256, password),
                })
            })
            .then(async resp => {
                if(resp.ok) {
                    const data = await resp.json();

                    await AsyncStorage.multiSet([
                        ["AuthToken", data.token],
                        ["Username", username]
                    ]);
                    props.login(true);
                }

                else {
                    switch(resp.status) {
                        case 400:
                            Alert.alert("Missing", "One or more fields are missing");
                            break;

                        case 406:
                            Alert.alert("Username Taken", "This username is taken");
                            break;

                        case 409:
                            Alert.alert("User Exists", "A user exists with this email");
                            break;

                        case 500:
                            Alert.alert("Server Error", "An internal server error occurred whilst trying to sign you in, please try again later");
                            break;

                        default:
                            Alert.alert("An unexpected error occurred whilst signing you up");
                            break;
                    }
                }
            }).finally(() => {
                setWorking(false);
            });
        }
    }

    const onOuterPress = () => {
        if(ignoreDismiss.current){
            ignoreDismiss.current = false;
            return;
        }
        Keyboard.dismiss();
    }

    const onInnerPress = () => {
        ignoreDismiss.current = true;

        setTimeout(() => {ignoreDismiss.current = false;},0)
    }

    return(
        <View style={[gs.bg,styles.container]}>
            {working === false && (<View>
                <View style={styles.backContainer}>
                    <Pressable onPress={() => props.navigate("Splash")}>
                        <Text style={[gs.header,styles.back]}>
                            <Icon.Close />
                        </Text>
                    </Pressable>
                </View>

            <TouchableWithoutFeedback onPress={onOuterPress} 
                                accessible={false}>
                <View style={styles.mainContainer}>
                    <View style={styles.info}>
                        <Text style={[gs.header, styles.main]}>Signup</Text>
                        <Text style={[gs.subtitle, styles.secondary]}>Start a new journey today</Text>
                    </View>
            
                    <View style={styles.form}>
                        <View>
                            <Text style={[gs.subtitle, styles.formLabel]}>Display Name</Text>
                            <TextInput style={[gs.input, gs.header, styles.input]} placeholder="SilasBreakdown" 
                            placeholderTextColor="#E6E1D9CC" keyboardType='email-address' value={username} onChangeText={setUsername} onPressIn={onInnerPress}/>
                        </View>

                        <View>
                            <Text style={[gs.subtitle,styles.formLabel]}>Email</Text>
                            <TextInput style={[gs.input,gs.header,styles.input]} placeholder="silas.breakdown@mech.com" 
                            placeholderTextColor="#E6E1D9CC" keyboardType='email-address' value={email} onChangeText={setEmail} onPressIn={onInnerPress} />
                        </View>

                        <View>
                            <Text style={[gs.subtitle, styles.formLabel]}>Password</Text>
                            <TextInput style={[gs.input, gs.header, styles.input]} placeholder="••••••••••"
                            placeholderTextColor="#E6E1D9CC" secureTextEntry={true} autoCapitalize='none' value={password} onChangeText={setPassword} onPressIn={onInnerPress} />
                        </View>

                        <View>
                            <Text style={[gs.subtitle, styles.formLabel]}>Confirm Password</Text>
                            <TextInput style={[gs.input, gs.header, styles.input]} placeholder="••••••••••"
                            placeholderTextColor="#E6E1D9CC" secureTextEntry={true} autoCapitalize='none' value={confirmPassword} onChangeText={setConfirmPassword} onPressIn={onInnerPress} onSubmitEditing={handleSignup} />
                        </View>

                        <Pressable style={[gs.accent, styles.button]} onPress={handleSignup}>
                            <Text style={[gs.header, styles.buttonText]}>Signup</Text>
                        </Pressable>
                    </View>
                </View>
                </TouchableWithoutFeedback>
            </View>)}
            {working && (
                <Text style={[gs.text,gs.header,{alignSelf:"center",fontSize:hp("5%")}]}>Loading</Text>
            )} 
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex:1,
    },
    back: {
        fontSize: hp('5%'),
    },
    backContainer: {
        paddingHorizontal: wp('2.5%'),
    },
    mainContainer: {
        justifyContent:"flex-start",
        alignItems: "center",
        gap: hp('5%'),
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
        gap: hp('4%'),
    },
    buttonText: {
        fontFamily: "Satoshi",
        fontSize: hp('3%'),
        textAlign: "center"
    },
    formLabel: {
        fontFamily: "Satoshi-Regular",
        fontSize: hp('2.1%'),
        paddingBottom: hp('0.5%')
    },
    input:{
        borderRadius: hp('1%'),
        height: hp('5%'),
        fontSize: hp('1.75%'),
    },
    message: {
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#ef7272cc",
        height: hp('5%'),
        width: wp('90%'),
        borderRadius: hp('2%'),
    },
    messageContainer: {
        justifyContent:"flex-end",
        alignItems: "center",
        flex: 1,
        gap: hp('10%'),
    }
});