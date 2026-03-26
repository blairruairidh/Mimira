import { View, StyleSheet, Text, Image, Alert } from "react-native";
import gs from '../util/GlobalStyles';
import * as Icon from '../util/Icon';
import { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { Dropdown } from "react-native-element-dropdown";


import Badge1 from '../../assets/Badges/Badge1.png';
import Badge2 from '../../assets/Badges/Badge2.png';
import Badge3 from '../../assets/Badges/Badge3.png';
import Badge4 from '../../assets/Badges/Badge4.png';
import Badge5 from '../../assets/Badges/Badge5.png';
import Badge6 from '../../assets/Badges/Badge6.png';

export default function User(){
    
    const [username, setUsername] = useState("");
    const [loading, setLoading] = useState(false);
    const [library, setLibrary] = useState([]);
    const [badge, setBadge] = useState(0);

    const badges = [
        {id:0, required:0, label:'No Badge', image:null},
        {id:1, required:1, label:'Badge 1', image:Badge1},
        {id:2, required:5, label:'Badge 2', image:Badge2},
        {id:3, required:10, label:'Badge 3', image:Badge3},
        {id:4, required:50, label:'Badge 4', image:Badge4},
        {id:5, required:250, label:'Badge 5', image:Badge5},
        {id:6, required:600, label:'Badge 6', image:Badge6},
    ];

    const read = library !== null ? library.filter(b => b.status === "read").length : 0;

    const data = badges.filter(b => read >= b.required).map(b => ({
        label: `${b.label} (requires ${b.required} read)`,
        value: b.id,
        image:b.image,
    }));    

    const getUserInfo = async () => {
        if(loading) return;
        setLoading(true);
        const user = await AsyncStorage.multiGet(["Username","AuthToken","Badge"]);
        setUsername(user[0][1]);
        const books = await AsyncStorage.getItem("books");
        setBadge(user[2][1]);
        setLibrary(books != null ? JSON.parse(books) : []);
        setLoading(false);

    }

    useEffect(() => {
        getUserInfo(); 
    }, []);

    const handleBadge = async (item) => {
        setLoading(true);
        const user = await AsyncStorage.multiGet(["Username","AuthToken"]);

        fetch('https://devweb2025.cis.strath.ac.uk/cgb23164-nodejs/api/users/badge',{
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'User': user[0][1],
                'AuthToken': user[1][1],
            },
            body: JSON.stringify({
                id:item.value
            })
        }).then( async resp => {
            if(resp.ok){
                await AsyncStorage.setItem('Badge',JSON.stringify(item.value));
                setBadge(parseInt(item.value));
            } else{
                console.log(resp);
            }
        }).finally(() => {
            setLoading(false);
        })

    }

    return(
        <View>
            <View style={styles.container}>
                {loading === false && (
                    <View style={{gap:hp("1%")}}>
                        <View style={{flexDirection:"row",gap:wp("2%"), alignItems:"center", justifyContent:"center"}}>
                            <Text style={[gs.text,gs.header,styles.username]}>{username}</Text>
                            {badge !== null && badge !== 0 && (<Image style={{height:hp("10%"),width:wp("10%")}} resizeMode="contain" source={badge !== null && badge > 0 ? badges.filter(b => parseInt(b.id) === parseInt(badge))[0].image : null} /> )}
                        </View>
                        <View style={[gs.card, styles.info]}>
                            <Text style={[gs.text,gs.header,styles.infoText]}>Info</Text>
                            <Text style={[gs.text,gs.subtitle,styles.infoText]}>{library.length} total book{library.length > 1 ? 's' : null}</Text>
                            <Text style={[gs.text,gs.subtitle,styles.infoText]}>{library.filter(b => b.status === "owned").length} owned</Text>
                            <Text style={[gs.text,gs.subtitle,styles.infoText]}>{library.filter(b => b.status === "to read").length} to read</Text>
                            <Text style={[gs.text,gs.subtitle,styles.infoText]}>{library.filter(b => b.status === "reading").length} reading</Text>
                            <Text style={[gs.text,gs.subtitle,styles.infoText]}>{library.filter(b => b.status === "read").length}  read</Text>
                            <Text style={[gs.text,gs.subtitle,styles.infoText]}>{library.filter(b => b.status === "read").reduce( (t,b) => t + b.page_count,0 )} pages read</Text>
                        </View>
                        <View style={{alignItems:"center"}}>
                            <Text style={[gs.text,gs.header,styles.username]}>Edit Badge:</Text>
                            <Dropdown style={[gs.input, styles.dropdown]} containerStyle={[gs.card, styles.dropdownContainer]} activeColor='#2E3440' itemTextStyle={gs.header} placeholderStyle={gs.subtitle} selectedTextStyle={gs.subtitle}
                            data={data} placeholder={data.length > 0 && badge !== null ? (data.filter(b => parseInt(b.value) === parseInt(badge)).length > 0 ? data.filter(b => parseInt(b.value) === parseInt(badge))[0].label : "None") : "None"} value={badge} onChange={(item) => handleBadge(item)}
                            maxHeight={hp("20%")} labelField="label" valueField="value"
                            />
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
})