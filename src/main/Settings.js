import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { View, StyleSheet, Text, Pressable, Alert } from "react-native";
import AsyncStorage from '@react-native-async-storage/async-storage';

import gs from '../util/GlobalStyles';

export default function Settings({ setLoggedIn }) {
    const handleLogout = async () => {
        Alert.alert(
            "Logout",
            "Are you sure you want to logout?",
            [
                { text: "Cancel"},
                {
                    text: "Logout",
                    onPress: async () => {
                        await AsyncStorage.clear(["AuthToken", "Username"]);
                        setLoggedIn(false);
                    }
                }
            ]
        );
    };


    return (
        <View style={styles.container}>
            <Text style={[gs.bold, gs.header, styles.title]}>Settings</Text>

                <Pressable style={[gs.card, styles.logoutButton]} onPress={handleLogout}>
                    <Text style={[gs.text, gs.header, styles.logoutText]}>Logout</Text>
                </Pressable>
            </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: wp("4%"),
    },
    title: {
        fontSize: hp("2%"),
        marginBottom: hp("4%"),
        textAlign: "center",
    },
    options: {
        gap: hp("3%"),
    },
    button: {
        padding: wp("4%"),
        alignItems: "center",
    },
    logoutButton: {
        padding: wp("4%"),
        alignItems: "center",
        backgroundColor: "#6f5096", 
    },
    logoutText: {
        color: "#e6e1d9cc",
    },
});
