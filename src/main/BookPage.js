import AsyncStorage from "@react-native-async-storage/async-storage";
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { Text, View, Pressable, StyleSheet} from "react-native";
import { useState, useEffect } from "react";
import gs from '../util/GlobalStyles';
import Library from "../main/Library";
import * as Icon from "../util/Icon";

export default function BookPage(props) {
    const [book, setBook] = useState(props.book_parameter);
    const [screen, setScreen] = useState(null);

    if (screen === "Library") {
        return <View><Library /></View>
    }
    return (
        <View>
            <Pressable style={styles.icon} onPress={() => setScreen("Library")} >
                                <Icon.Close width={wp("20%")} height={wp("20%")} fill={"#E6E1D9"} />
                            </Pressable>
            <View>
                <Text style={[gs.text, gs.subtitle]}>{book.title}</Text>
                <Text style={[gs.text, gs.subtitle]}>{book.author}</Text>
            </View>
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