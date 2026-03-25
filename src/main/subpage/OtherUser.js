import { Text, View, StyleSheet, FlatList, Pressable } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useState, useEffect } from "react";
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

import * as Icon from '../../util/Icon';
import Review from "../component/Review";
import gs from '../../util/GlobalStyles';

export default function OtherUser({ user, setUser, setVersion, setISBN, setShowNav }) {
    const [loading, setLoading] = useState(false);
    const [reviews, setReviews] = useState([]);

    // TODO: swap to /api/users/info/:user but change api to return current badge as well
    //       Also need to pull badge in on manual login, hopefully same enpoint as /library/get
    //       Comrehensive error handling for fetches

    const getReviews = async () => {
        if(loading) return;
        setLoading(true);
        const userInfo = await AsyncStorage.multiGet(["Username","AuthToken"]);

        fetch(`https://devweb2025.cis.strath.ac.uk/cgb23164-nodejs/api/reviews/u/${user}`,{
            method:'POST',
            headers:{
                'Content-Type': 'application/json',
                'User': userInfo[0][1],
                'AuthToken': userInfo[1][1],
            } 
        }).then(async resp => {
            if(resp.ok){
                const data = await resp.json();
                setReviews(data.reviews);
                
                
            } else{
                console.log(resp.status);
                console.log(resp);
            }
        }).finally(() => {
            setLoading(false);
        })

    }

    useEffect(() => {
        getReviews();
    },[])
    
    return(
        <View>
            <Pressable style={styles.icon} onPress={() => {
                    setShowNav(true);
                    setVersion("Search");
                    }} >
                    <Icon.Close width={wp("15%")} height={wp("15%")} fill={"#E6E1D9"} />
                </Pressable>
            <View style={styles.container}>
                {loading === false && (
                    <View style={{gap:hp("1%")}}>
                        <View>
                            <Text style={[gs.text,gs.header,styles.username]}>{user}</Text>
                        </View>

                        <View>
                            <Text style={[gs.text,gs.header,{marginHorizontal:wp("2%"), fontSize:hp("2%")}]}>Reviews:</Text>

                            <FlatList
                                    data={reviews}
                                    renderItem={({ item }) => <Review review={item} setUser={setUser} setVersion={setVersion} setISBN={setISBN} setShowNav={setShowNav} />}
                                    keyExtractor={(item) => item.review.toString()}
                                    contentContainerStyle={styles.feed}
                                    style={[gs.card,{marginHorizontal:wp("2%"),borderRadius:hp("1%"), maxHeight: hp("60%"), width:wp("80%")}]}
                                    ListFooterComponent={<Text style={[gs.text,gs.header,{textAlign:"center",fontSize:hp("2%")}]}>No more posts found</Text>}
                            />


                        </View>
                    </View>
                )}

                {loading && (
                    <Text style={[gs.text, gs.header, styles.username]}>Loading...</Text>
                )}
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container:{
        alignItems:"center",
        justifyContent:"center",
        gap:hp("1%"),
    },
    username:{
        fontSize:hp("3%"),
        textAlign:"center"
    },
    info:{
        gap:wp("2%"),
        width:wp("60%"),
        padding:wp("2%"),
        borderRadius:hp("2%"),
        alignItems:"center",
    },
    infoText:{
        textAlign:"center",
        fontSize:hp("2%"),
    },
    feed: {
        gap: hp("2%"),
        padding: wp("4%"),
    },
})