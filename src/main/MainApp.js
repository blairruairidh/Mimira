import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { View, StyleSheet, Pressable } from "react-native";
import { useState } from "react";

import gs from '../util/GlobalStyles';
import * as Icon from "../util/Icon";
import Library from "./Library";
import Feed from './Feed';
import Map from './Map';
import Settings from './Settings';
import User from './User';


export default function MainApp({ login }) {
    const [screen, setScreen] = useState("Home");
    const [showNav, setShowNav] = useState(true);
    
    const renderScreen = () => {
        switch(screen) {
            case "Map":
                return (<Map />);

            case "Home":
                return (<Feed setShowNav={setShowNav} />);

            case "Library":
                return (<Library setShowNav={setShowNav} />);
            
            case "Settings":
                return (<Settings setLoggedIn={login} />);
            
            case "User":
                return (<User />);
        }
    }

    return(
        <View style={styles.container}>
            <View style={styles.content}>
                { renderScreen() }
            </View>

            { showNav && (
                <View style={[styles.footer, gs.card]}>
                    <Pressable style={styles.icon} onPress={() => setScreen("Map")} disabled={screen === "Map"} >
                        <Icon.MapPin width={wp("20%")} height={wp("20%")} fill={screen === "Map" ? "#E6E1D9" : "#00000000"} />
                    </Pressable>

                    <Pressable style={styles.icon} onPress={() => setScreen("Library")} disabled={screen === "Library"} >
                        <Icon.Books width={wp("20%")} height={wp("20%")} fill={screen === "Library" ? "#E6E1D9" : "#00000000"} />
                    </Pressable>

                    <Pressable style={styles.icon} onPress={() => setScreen("Home")} disabled={screen === "Home"} >
                        <Icon.Home width={wp("20%")} height={wp("20%")} fill={screen === "Home" ? "#E6E1D9" : "#00000000"} />
                    </Pressable>

                    <Pressable style={styles.icon} onPress={() => setScreen("User")} disabled={screen === "User"} >
                        <Icon.User width={wp("20%")} height={wp("20%")} fill={screen === "User" ? "#E6E1D9" : "#00000000"} />
                    </Pressable>

                    <Pressable style={styles.icon} onPress={() => setScreen("Settings")} disabled={screen === "Settings"} >
                        <Icon.Settings width={wp("20%")} height={wp("20%")} fill={screen === "Settings" ? "#E6E1D9" : "#00000000"} />
                    </Pressable>
                </View>
            )}
        </View>
    )
}

const styles = StyleSheet.create({
    footer: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        width: wp("100%"),
        height: hp("10%"),
        borderRadius: hp("2%"),
    },
    container: {
        flex: 1,
        justifyContent: "flex-end",
    },
    content: {
        flexGrow: 1,
    },
});