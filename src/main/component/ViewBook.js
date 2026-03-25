import AsyncStorage from "@react-native-async-storage/async-storage";
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import {Text, View, Pressable, StyleSheet, ScrollView, Image} from "react-native";
import { useState, useEffect } from "react";
import gs from '../../util/GlobalStyles';
import * as Icon from "../../util/Icon";

export default function ViewBook({isbn, setISBN, setBook, navigation, setShowNav}) {
    const [localBook, setLocalBook] = useState("");
    const [loading, setLoading] = useState(false);
    

    const getBook = async () => {
        setLoading(true);
        const user = await AsyncStorage.multiGet(["Username","AuthToken"]);
        fetch(`https://devweb2025.cis.strath.ac.uk/cgb23164-nodejs/api/books/${isbn}`,{
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'User': user[0][1],                       
                'AuthToken': user[1][1],
            }
        })
        .then (async resp => {
            if (resp.ok) {
                const data = await resp.json();
                setLocalBook(data.book);
            } else {
                console.log(resp);
            }
        }).finally(() => {
            setLoading(false);
        })
    }

    useEffect(() => {
        getBook();
    }, []);

    return (
        <ScrollView>
            {loading === false && (
            <View style={{gap:hp("2%")}}>
                <Pressable style={styles.icon} onPress={() => {
                    setShowNav(true);
                    setLocalBook("");
                    navigation("Search");
                    }} >
                    <Icon.Close width={wp("15%")} height={wp("15%")} fill={"#E6E1D9"} />
                </Pressable>
                <View style={{gap:hp("2%")}}>
                    <View style={{flexDirection:"row",justifyContent:"space-between", gap:wp("2%")}}>
                        <Image style={styles.cover} source={{uri:encodeURI(localBook.cover_link)}}/>
                        <View style={{width:wp("50%"), gap:hp("1%")}}>
                            <Text style={[gs.text, gs.header]}>{localBook.title}</Text>
                            <Text style={[gs.text, gs.subtitle]}>{localBook.author}</Text>
                            <Text style={[gs.text, gs.subtitle]}>{localBook.date_published}</Text>
                            <Text style={[gs.text, gs.subtitle]}>Pages: {localBook.page_count}</Text>
                            <Text style={[gs.text, gs.subtitle]}>Genre: {localBook.category}</Text>
                        </View>
                    </View>
                    <Text style={[gs.text, gs.subtitle]}>{localBook.description}</Text>
                </View>

                <View style={styles.controlButton}>
                    
                    <Pressable onPress={() => {
                        setBook(localBook);
                        navigation("Reviews");
                        }} style={styles.reviewButton}>
                        <Text style={[gs.header, gs.accent, styles.buttonText]}>
                            See Reviews
                        </Text>
                    </Pressable>
                </View>
            </View> )}
            {loading && (
                <View style={{justifyContent:"center", alignItems:"center", height:hp("20%")}}>
                    <Text style={[gs.text,gs.header,{alignSelf:"center", fontSize:hp("3%")}]}>Loading book information, please wait.</Text>
                </View>
            )}
                    
        </ScrollView>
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
        //justifyContent: "flex-end",
        padding:wp("2%"),
        gap:hp("2%"),
    },
    content: {
        flexGrow: 1,
    },
    cover:{
        justifyContent: 'center',
        alignItems: 'center',
        width:wp("50%"),
        height:wp("70%"),
        borderTopLeftRadius:hp("1%"),
        borderTopRightRadius:hp("1%"),
    },
    reviewButton:{
        alignSelf:"center",
        borderRadius: hp('1%'),
        padding: wp('1%')
    },
    buttonText:{
        padding:wp("2%"),
        borderRadius:hp("1%"),
    }
});