import gs from '../GlobalStyles';
import { View, Text, TextInput, Pressable, StyleSheet, Alert } from 'react-native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { useState } from 'react';


export default function Signup(props){

    const [email, setEmail] = useState("");
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const handleSignup = () => {
        const regex = /[\s@]+/;
        if(!email || !username || !password || !confirmPassword){
            Alert.alert("Signup Error","Inputs cannot be empty, please try again.");
        } else if (regex.test(username)){
            Alert.alert("Signup Error","Username cannot contain '@' or spaces, please try again.");
        } else if (password !== confirmPassword){
            Alert.alert("Signup Error", "Passwords must match, please try again.");
        } else{

        }
    }

    return (
        <View style={[gs.bg,styles.container]}>
                    <View style={styles.backContainer}>
                        <Pressable onPress={() => props.navigate("Splash")}>
                            <Text style={[gs.header,styles.back]}>X</Text>
                        </Pressable>
                    </View>
        
                    <View style={styles.mainContainer}>
                        <View style={styles.info}>
                            <Text style={[gs.header,styles.main]}>Signup</Text>
                            <Text style={[gs.subtitle,styles.secondary]}>Start a new journey today</Text>
                        </View>
        
                        <View style={styles.form}>
                            <View>
                                <Text style={[gs.subtitle,styles.formLabel]}>Display Name</Text>
                                <TextInput style={[gs.input,gs.header,styles.input]} placeholder="SilasBreakdown" 
                                placeholderTextColor="#E6E1D9cc"  keyboardType='email-address'value={username} onChange={setUsername}/>
                            </View>

                            <View>
                                <Text style={[gs.subtitle,styles.formLabel]}>Email</Text>
                                <TextInput style={[gs.input,gs.header,styles.input]} placeholder="silas.breakdown@mech.com" 
                                placeholderTextColor="#E6E1D9cc"  keyboardType='email-address'value={email} onChange={setEmail}/>
                            </View>
        
                            <View>
                                <Text style={[gs.subtitle,styles.formLabel]}>Password</Text>
                                <TextInput style={[gs.input,gs.header,styles.input]} placeholder="●●●●●●●●●●" 
                                placeholderTextColor="#E6E1D9cc" secureTextEntry={true} autoCapitalize='none' value={password} onChange={setPassword}/>
                            </View>

                            <View>
                                <Text style={[gs.subtitle,styles.formLabel]}>Confirm Password</Text>
                                <TextInput style={[gs.input,gs.header,styles.input]} placeholder="●●●●●●●●●●" 
                                placeholderTextColor="#E6E1D9cc" secureTextEntry={true} autoCapitalize='none' value={confirmPassword} onChange={setConfirmPassword}/>
                            </View>
        
                            <Pressable style={[gs.accent,styles.button]} onPress={handleSignup}>
                                <Text style={[gs.header,styles.buttonText]}>Signup</Text>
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