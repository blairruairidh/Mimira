import { View, StyleSheet, Text, ScrollView } from "react-native";
import gs from '../util/GlobalStyles';
import * as Icon from '../util/Icon';
import { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';


export default function User(){
    
    const [username, setUsername] = useState("");
    const [loading, setLoading] = useState(false);
    const [library, setLibrary] = useState([]);

    const getUserInfo = async () => {
        if(loading) return;
        setLoading(true);
        const user = await AsyncStorage.multiGet(["Username","AuthToken"]);
        setUsername(user[0][1]);
        const books = await AsyncStorage.getItem("books");
        setLibrary(JSON.parse(books));
        setLoading(false);

        // fetch(`https://devweb2025.cis.strath.ac.uk/cgb23164-nodejs/api/reviews/u/${user[0][1]}`,{
        //     method:'POST',
        //     headers:{
        //         'Content-Type': 'application/json',
        //         'User': user[0][1],
        //         'AuthToken': user[1][1],
        //     }
        // }).then(async resp => {
        //     if(resp.ok){
        //         const data = await resp.json();

        //         setReviews(data.reviews);
                
                
        //     } else{
        //         console.log(resp.status);
        //         console.log(resp);
        //     }
        // }).finally(() => {
        //     setLoading(false);
        // })
    }

    useEffect(() => {
        getUserInfo();
    }, []);

    return(
        <View>
            <View style={styles.container}>
                {loading === false && (
                    <View style={{gap:hp("1%")}}>
                        <View>
                            <Text style={[gs.text,gs.header,styles.username]}>{username}</Text>
                        </View>
                        <View style={[gs.card, styles.info]}>
                            <Text style={[gs.text,gs.header,styles.infoText]}>Info</Text>
                            <Text style={[gs.text,gs.subtitle,styles.infoText]}>{library.length} total book{library.length > 1 ? 's' : null}</Text>
                            <Text style={[gs.text,gs.subtitle,styles.infoText]}>{library.filter(b => b.status === "owned").length} owned</Text>
                            <Text style={[gs.text,gs.subtitle,styles.infoText]}>{library.filter(b => b.status === "to read").length} to read</Text>
                            <Text style={[gs.text,gs.subtitle,styles.infoText]}>{library.filter(b => b.status === "reading").length} reading</Text>
                            <Text style={[gs.text,gs.subtitle,styles.infoText]}>{library.filter(b => b.status === "read").length}  read</Text>
                            <Text style={[gs.text,gs.subtitle,styles.infoText]}>{library.filter(b => b.status === "read").reduce( (t,b) => t + b.page_count,0 )}  pages read</Text>
                        </View>
                    </View>
                )}

                {loading && (
                    <Text style={[gs.text, gs.header, styles.username]}>Loading...</Text>
                )}
            </View>
        </View>
    );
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
    }
})