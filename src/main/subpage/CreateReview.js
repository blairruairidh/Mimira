import {Text, View, Pressable, StyleSheet, ScrollView, Image, TextInput, Alert, Keyboard, TouchableWithoutFeedback} from "react-native";
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import AsyncStorage from "@react-native-async-storage/async-storage";
import gs from '../../util/GlobalStyles';
import * as Icon from "../../util/Icon";
import { useState, useRef } from "react";

export default function CreateReview({book, setPageType}) {
    const [numberRating, setNumberRating] = useState("");
    const [reviewText, setReviewText] = useState("");

    const checkNumberRating = (n) => {
        const numerical = n.replace(/^(?!^[1-5]$).*$/, "");
        setNumberRating(numerical);
    }

    const submitReview = async () => {
        if (numberRating === "" && reviewText === ""){
            Alert.alert("EMPTY REVIEW. Put something in both boxes and then press submit.");
        } else {
            const user = await AsyncStorage.multiGet(["Username","AuthToken"]);
            await fetch('https://devweb2025.cis.strath.ac.uk/cgb23164-nodejs/api/reviews/add',{
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'User': user[0][1],
                    'AuthToken': user[1][1],
                },
                body: JSON.stringify({
                    'isbn': book.isbn,
                    'content': reviewText,
                    'review': numberRating*1,
                }) 
            }) .then (async resp => {
                if (resp.status === 403){
                    Alert.alert("You already have a review for this book.");
                }
                else if (!resp.ok) {
                    Alert.alert("Could not send your review to the server. Try again later.");
                }
            }) .finally (() => {
                setPageType("Book");
            });
        }
    }

    const ignoreDismiss = useRef(false);
    
    const onOuterPress = () => {
        if(ignoreDismiss.current){
            ignoreDismiss.current = false;
            return;
        }
        Keyboard.dismiss();
    }

    const onInnerPress = () => {
        ignoreDismiss.current = true;

        setTimeout(() => {ignoreDismiss.current = false;},0)
    }

    return (
        <TouchableWithoutFeedback onPress={onOuterPress} accessible={false} >
            <ScrollView contentContainerStyle={styles.container}>
                <Pressable style={styles.icon} onPress={() => { setPageType("Book");}} >
                    <Icon.Close width={wp("15%")} height={wp("15%")} fill={"#E6E1D9"} />
                </Pressable>
                <View style={styles.bookInfo}>
                    <Image style={styles.cover} source={{uri:encodeURI(book.cover_link)}}/>
                    <View style={styles.bookInfoText}>
                        <Text style={[gs.text, gs.header]}>{book.title}</Text>
                        <Text style={[gs.text, gs.subtitle]}>{book.author}</Text>
                    </View>
                </View>
                <View style={styles.form}>
                    <TextInput style={[styles.reviewInput, gs.card, gs.header]} placeholder="Rate your experience out of 5..." placeholderTextColor={"#e6e1d9cc"} value={numberRating} onChangeText={checkNumberRating} autoCapitalize='none' keyboardType="numeric" onPressIn={onInnerPress} />
                    <TextInput style={[styles.reviewInput, gs.card, gs.header, {maxHeight:hp('60%')}]} placeholder="Write your review here..." placeholderTextColor={"#e6e1d9cc"} value={reviewText} onChangeText={setReviewText} multiline={true} onPressIn={onInnerPress} />
                    
                    <View style={styles.controlButton}>
                        <Pressable style={styles.submitButton} onPress={() => {
                            submitReview();
                        
                        }}>
                            <Text style={[gs.header, gs.accent,styles.apply]}>
                                Submit
                            </Text>
                        </Pressable>
                    </View>
                </View>
            </ScrollView>
        </TouchableWithoutFeedback>
    )
}

const styles = StyleSheet.create ({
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
    reviewInput: {
        borderRadius: hp('1%'),
        padding: wp('2%'),
    },
    form: {
        gap: hp('2%'),
    },
    submitButton: {
        borderRadius: hp('1%'),
        padding: wp('1%')
    },
    controlButton: {
        alignItems: "center",
    },
    container:{
        padding: wp('1%'),
        gap:hp('2%'),
    },
    apply:{
        padding:wp("3%"),
        borderRadius:hp("1%"),
    },
    cover:{
        justifyContent: 'center',
        alignItems: 'center',
        width:wp("50%"),
        height:wp("70%"),
        borderTopLeftRadius:hp("1%"),
        borderTopRightRadius:hp("1%"),
    },
})