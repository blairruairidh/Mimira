import AsyncStorage from "@react-native-async-storage/async-storage";
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import {Text, View, Pressable, StyleSheet, ScrollView, Image} from "react-native";
import { useState, useEffect } from "react";
import gs from '../../util/GlobalStyles';
import * as Icon from "../../util/Icon";
import { Dropdown } from 'react-native-element-dropdown';

export default function ViewBook({isbn, setISBN, setBook, navigation, setShowNav}) {
    const [localBook, setLocalBook] = useState("");
    //const [screen, setScreen] = useState(null);
    

    const getBook = async () => {
        fetch(`https://devweb2025.cis.strath.ac.uk/cgb23164-nodejs/api/books/${isbn}`,{
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'User': 'Silas',                       
                'AuthToken': 'efad92fc-6161-4025-8f99-b414452b888f',
            }
        })
        .then (async resp => {
            if (resp.ok) {
                const data = await resp.json();
                console.log(data);
                setLocalBook(data);
            } else {
                console.log(resp);
            }
        })
    }

    useEffect(() => {
        getBook();
    }, []);

    return (
        <ScrollView>
            <Pressable style={styles.icon} onPress={() => {
                setShowNav(true);
                setLocalBook("");
                navigation("Feed");
                }} >
                <Icon.Close width={wp("15%")} height={wp("15%")} fill={"#E6E1D9"} />
            </Pressable>
            <View>
                <Text style={[gs.header, styles.label]}></Text>
                <Image style={styles.cover} source={{uri:encodeURI(localBook.cover_link)}}/>
                <Text style={[gs.text, gs.header]}>{localBook.title}</Text>
                <Text style={[gs.text, gs.subtitle]}>{localBook.author}</Text>
                <Text></Text>
                <Text style={[gs.text, gs.subtitle]}>{localBook.date_published}</Text>
                <Text style={[gs.text, gs.subtitle]}>Pages: {localBook.page_count}</Text>
                <Text style={[gs.text, gs.subtitle]}>Genre: {localBook.category}</Text>
                <Text></Text>
                <Text style={[gs.text, gs.subtitle]}>{localBook.description}</Text>
            </View>

            <View style={styles.controlButton}>
                
                <Pressable onPress={() => {
                    setLocalBook(localBook);
                    navigation("Reviews");
                    }}>
                    <Text style={[gs.header, gs.accent,styles.apply]}>
                        See Reviews
                    </Text>
                </Pressable>
            </View>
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
    dropdown:{
        height:hp("4%"),
        borderRadius:hp("1%"),
        width:wp("50%"),
        padding:wp("2%"),
    },
    dropdownContainer:{
        borderColor:"none",
        borderRadius:hp("1%"),
    },
});