import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { View, StyleSheet, Text, Pressable, Alert } from "react-native";
import { useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

import gs from '../util/GlobalStyles';

export default function Settings({ setLoggedIn }) {

    const [loading,setLoading] = useState(false);

    const handleLogout = async () => {
        Alert.alert(
            "Logout",
            "Are you sure you want to logout? If you logout without syncing your library it will be lost.",
            [
                { text: "Cancel"},
                {
                    text: "Logout",
                    onPress: async () => {
                        await AsyncStorage.clear();
                        setLoggedIn(false);
                    }
                }
            ]
        );
    };

    const handleSync = async () => {
        if(loading) return;
        setLoading(true);
        const user = await AsyncStorage.multiGet(["Username","AuthToken","books"]);


        if(user[2][1] === null || user[2][1].length === 0){
            Alert.alert("Error","No library to sync");
            return;
        }

        const changes = JSON.parse(user[2][1]).map(b => ({
            isbn: b.isbn,
            status: b.status
        }));

        fetch('https://devweb2025.cis.strath.ac.uk/cgb23164-nodejs/api/library/update',{
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'User': user[0][1],
                'AuthToken': user[1][1],
            },
            body: JSON.stringify( {changes: changes})
        })
        .then(resp => {
            if(!resp.ok){
                Alert.alert("Error", "Error synching with server please try again.");
            } else{
                Alert.alert("Success","Succesfully synced library with server.");
            }
        }).finally(() => {
            setLoading(false);
        })
    }


    return (
        <View style={styles.container}>
            <Text style={[gs.bold, gs.header, styles.title]}>Settings</Text>

            <View style={{alignItems:"center", gap:wp("8%")}}>
                <Pressable style={[gs.card, styles.button, {backgroundColor:'#7e2525'}]} onPress={handleLogout}>
                    <Text style={[gs.text, gs.header, styles.logoutText]}>Logout</Text>
                </Pressable>

                <Pressable style={[gs.card, styles.button, gs.accent]} onPress={handleSync}>
                    <Text style={[gs.text, gs.header, styles.logoutText]}>Sync Library With Server</Text>
                </Pressable>

            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: wp("4%"),
    },
    title: {
        fontSize: hp("3%"),
        marginBottom: hp("4%"),
        textAlign: "center",
    },
    options: {
        gap: hp("3%"),
    },
    button: {
        padding: wp("4%"),
        alignItems: "center",
        borderRadius:hp("2%"),
        width:wp("50%")
    },
    logoutText: {
        color: "#e6e1d9cc",
        fontSize:hp("3%"),
        textAlign:"center",
    },
});
