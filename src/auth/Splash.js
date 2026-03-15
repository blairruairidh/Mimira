import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { View, Text, StyleSheet, Pressable } from 'react-native';

import gs from '../util/GlobalStyles';

export default function Splash(props) {
    return(
        <View style={[gs.bg,styles.container]}>
            <View style={styles.logoContainer}>
                <Text style={[gs.header, styles.logo]}>Mimira</Text>
            </View>

            <View style={styles.bottomContainer}>
                <View style={styles.textContainer}>
                    <Text style={[gs.header, gs.bold, styles.text]}>Discover books differently.</Text>
                    <Text style={[gs.subtitle, gs.text, styles.text]}>Share your journey. Scan your shelf. Explore nearby. Earn rewards.</Text>
                </View>

                <View style={styles.buttonContainer}>
                    <Pressable onPress={() => props.navigate("Login")} style={[gs.accent, styles.button]}>
                        <Text style={[gs.header, styles.buttonText]}>Login</Text>
                    </Pressable>

                    <Pressable onPress={() => props.navigate("Signup")} style={[gs.card, styles.button]}>
                        <Text style={[gs.header, styles.buttonText]}>Signup</Text>
                    </Pressable>
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    logo: {
        fontFamily: "Eunomia-Bold",
        fontSize: hp('10%'),
        letterSpacing: wp('2%'),
    },
    logoContainer: {
        justifyContent: "center",
        alignItems: "center",
        flex: 1,
    },
    bottomContainer: {
        flex: 1,
        justifyContent: "space-between",
    },
    buttonContainer: {
        flexDirection: "row",
        justifyContent: "space-between",
        paddingHorizontal: wp('5%'),
        gap: wp('5%'),
    },
    button: {
        flex: 1,
        paddingHorizontal: wp('2%'),
        paddingVertical: hp('1.2%'),
        borderRadius: hp('0.75%'),
        alignItems: "center",
    },
    textContainer: {
        justifyContent: "center",
        alignItems: "center",
        gap: hp('3%'),
        paddingHorizontal: wp('2%'),
    },
    buttonText: {
        fontSize: hp('2.5%'),
        fontFamily: "Satoshi",
    },
    text: {
        fontSize: hp('2.5%'),
        textAlign: "center",
        fontWeight: "normal",
        fontStyle: "normal",
    },
});