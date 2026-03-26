import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import {Text, View, Pressable, StyleSheet, ScrollView, Image} from "react-native";
import { useEffect, useState } from "react";
import gs from '../../util/GlobalStyles';
import * as Icon from "../../util/Icon";
import { Dropdown } from 'react-native-element-dropdown';

export default function BookPage({book,pageType, setBook, setPageType, setBookPageFlag, postBookPageUpdate, setShowNav}) {
    //const [screen, setScreen] = useState(null);
    const [status, setStatus] = useState(book.status);

    const statusData = [
        {label:"Owned", value:"owned"},
        {label:"To Read", value:"to read"},
        {label:"Reading", value:"reading"},
        {label:"Read", value:"read"}
    ]

    useEffect(() => {
        if(pageType === "Book") setShowNav(false);
    },[pageType, setShowNav]);

    
    return (
        <ScrollView contentContainerStyle={styles.container} style={{height:hp("80%")}}>
            <Pressable style={styles.icon} onPress={() => {postBookPageUpdate(book, status); setShowNav(true); setPageType("Library"); }} >
                <Icon.Close width={wp("15%")} height={wp("15%")} fill={"#E6E1D9"} />
            </Pressable>
            <View>
                <View style={[styles.bookInfo]}>
                    <Image style={styles.cover} source={{uri:encodeURI(book.cover_link)}}/>
                    <View style={[styles.bookInfoText]}>
                        <Text style={[gs.text, gs.header]}>{book.title}</Text>
                        <Text style={[gs.text, gs.subtitle]}>{book.author}</Text>
                        <Text style={[gs.text, gs.subtitle]}>Date Published: {book.date_published}</Text>
                        <Text style={[gs.text, gs.subtitle]}>Pages: {book.page_count}</Text>
                        <Text style={[gs.text, gs.subtitle]}>Genre: {book.category}</Text>
                    </View>
                </View>

                <Text style={[gs.text, gs.subtitle]}>{book.description}</Text>
            </View>
            <View>
                <Text style={[gs.text, gs.header]}>Status:</Text>
                <Dropdown style={[styles.dropdown, gs.input]} containerStyle={[gs.card, styles.dropdownContainer]} activeColor='#2E3440' itemTextStyle={gs.header} placeholderStyle={gs.subtitle} selectedTextStyle={gs.subtitle} 
                data={statusData} placeholder={statusData.map( (s) => s.value === book.status )[0].label} value={book.status} onChange={(item) => {
                    setStatus(item.value);
                    setBookPageFlag(true);
                }} maxHeight={hp("20%")} labelField="label" valueField="value"
                />
            </View>

            <View style={styles.controlButton}>
                <Pressable style={[styles.createReviewButton, gs.accent]} onPress={() => {
                setPageType("Create Review");
                }}>
                    <Text style={[gs.header, gs.accent,styles.apply]}>
                        Create Review
                    </Text>
                </Pressable>
            </View>
        </ScrollView>
    )
}


const styles = StyleSheet.create({
    createReviewButton: {
        borderRadius: hp('1%'),
        padding: wp('1%')
    },
    controlButton: {
        alignItems: "center",
    },
    bookInfo: {
        flexDirection: "row",
        flexWrap: "wrap",
        justifyContent: "space-between",
        marginBottom: hp('1%')
        //gap: wp('1%'),
    },
    bookInfoText: {
        width:wp('40%'),
    },
    footer: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        width: wp("100%"),
        height: hp("10%"),
        borderRadius: hp("2%"),
    },
    container: {
        flexDirection:"column",
        gap:hp("1%"),
        padding:wp("2%"),
        // height:hp("80%"),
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
    apply:{
        padding:wp("2%"),
        borderRadius:hp("1%"),
        flexWrap:"wrap",
    },
});