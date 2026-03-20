import AsyncStorage from "@react-native-async-storage/async-storage";
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import {Text, View, Pressable, StyleSheet, ScrollView, Image} from "react-native";
import { useState, useEffect } from "react";
import gs from '../util/GlobalStyles';
import * as Icon from "../util/Icon";
import { Dropdown } from 'react-native-element-dropdown';

export default function BookPage({bookForPage, setBookForPage, setPageType, setBookPageFlag}) {
    //const [screen, setScreen] = useState(null);

    const statusData = [
        {label:"Owned", value:"owned"},
        {label:"To Read", value:"to read"},
        {label:"Reading", value:"reading"},
        {label:"Read", value:"read"}
    ]

    return (
        <ScrollView>
            <Pressable style={styles.icon} onPress={() => setPageType("Library")} >
                <Icon.Close width={wp("15%")} height={wp("15%")} fill={"#E6E1D9"} />
            </Pressable>
            <View>
                <Text style={[gs.header, styles.label]}></Text>
                <Image style={styles.cover} source={{uri:encodeURI(bookForPage.cover_link)}}/>
                <Text style={[gs.text, gs.header]}>{bookForPage.title}</Text>
                <Text style={[gs.text, gs.subtitle]}>{bookForPage.author}</Text>
                <Text></Text>
                <Text style={[gs.text, gs.subtitle]}>{bookForPage.date_published}</Text>
                <Text style={[gs.text, gs.subtitle]}>Pages: {bookForPage.page_count}</Text>
                <Text style={[gs.text, gs.subtitle]}>Genre: {bookForPage.category}</Text>
                <Text></Text>
                <Text style={[gs.text, gs.subtitle]}>{bookForPage.description}</Text>
            </View>
            <View>
                <Text></Text>
                <Text style={[gs.text, gs.header]}>Status:</Text>
                <Dropdown style={[styles.dropdown, gs.input]} containerStyle={[gs.card, styles.dropdownContainer]} activeColor='#2E3440' itemTextStyle={gs.header} placeholderStyle={gs.subtitle} selectedTextStyle={gs.subtitle} 
                data={statusData} placeholder={statusData.map( (s) => s.value === bookForPage.status )[0].label} value={bookForPage.status} onChange={(item) => {
                    bookForPage.status = item.value;
                    setBookPageFlag(true);
                }} maxHeight={hp("20%")} labelField="label" valueField="value"
                />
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