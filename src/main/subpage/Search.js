import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { StyleSheet, Text, View, Pressable, TextInput, Keyboard, TouchableWithoutFeedback } from "react-native";
import { useEffect, useState, useRef } from "react";
import AsyncStorage from '@react-native-async-storage/async-storage';

import * as Icon from '../../util/Icon';
import gs from '../../util/GlobalStyles';

export default function Search({ type, query, navigation, setUser, setISBN, setType, setQuery, nav }) {
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(true);
    const [saveType, setSaveType] = useState(type);

    const search = async () => {
        setLoading(true);
        setSaveType(type);

        const user = await AsyncStorage.multiGet(["Username","AuthToken"]);
        await fetch(`https://devweb2025.cis.strath.ac.uk/cgb23164-nodejs/api/search?${type}=${query}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'User': user[0][1],
                'AuthToken': user[1][1],
            },
        })
        .then(async resp => {
            if(resp.ok){
                const data = await resp.json();

                setResults(data.result);
            }
        })
        .finally(() => {
            setLoading(false);
    });
    }

    useEffect(() => {
        search();
    }, [])

    const renderResults = () => {
        if(loading) {
            return(
                <Text style={[gs.text,gs.header,styles.error]}>Loading...</Text>
            );
        }
        
        if(results != null && results.length === 0){
            return(
                <Text style={[gs.text,gs.header,styles.error]}>No results for your search.</Text>
            );
        }

        if(saveType === "user") {
            return(
                results.map((u,i) => {
                    return(
                        <Pressable key={i} style={[gs.card,styles.result]} onPress={() => {
                            setUser(u.username);
                            navigation("User");
                        }}>
                            <Text style={[gs.text,gs.header,styles.username]}>{u.username}</Text>
                        </Pressable>
                    );
                })
            );
        }

        if(saveType === "book") {
            return(
                    results.map((b,i) => {
                        return (
                            <Pressable key={i} style={[gs.card,styles.result]} onPress={() => {
                                setISBN(b.isbn);
                                navigation("Book");
                            }}>
                                <Text style={[gs.text,gs.header,styles.username]}>{b.title}</Text>
                            </Pressable>
                    );
                })
            );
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
    
    return(
        <TouchableWithoutFeedback onPress={onOuterPress} accessible={false} >
            <View>
                    <View style={styles.backContainer}>
                        <Pressable onPress={() => {
                            nav(true);
                            setQuery("");
                            setType("user");
                            navigation("Feed");
                            }}>
                            <Text style={[gs.header, styles.back]}>
                                <Icon.Close />
                            </Text>
                        </Pressable>
                    </View>

                    <View style={styles.searchBar}> 
                        <TextInput style={[styles.search, gs.card, gs.header]} placeholder="Search..." placeholderTextColor={"#e6e1d9cc"} value={query} onChangeText={setQuery} onSubmitEditing={search} autoCapitalize='none' onPressIn={onInnerPress} />

                        <View style={styles.toggles}>
                            <Pressable onPress={() => setType("user")} style={[styles.toggleButton, type === "user" ? styles.activeToggle : gs.card]} >
                                <Text style={gs.header}>Users</Text>
                            </Pressable>

                            <Pressable onPress={() => setType("book")} style={[styles.toggleButton, type === "book" ? styles.activeToggle : gs.card]}>
                                <Text style={gs.header}>Books</Text>
                            </Pressable>
                        </View>
                    </View>

                    <Text style={[gs.header,gs.text,styles.header]}>Results:</Text>
                    
                    <View style={styles.resultsContainer}>
                        {renderResults()}
                    </View>
            </View>
        </TouchableWithoutFeedback>
    )
}

const styles = StyleSheet.create({
    backContainer: {
        paddingHorizontal: wp('2.5%'),
    },
    back: {
        fontSize: hp('5%'),
    },
    resultsContainer: {
        gap: hp("1%"),
        padding: wp("2%"),
        alignItems: "center",
    },
    error: {
        fontSize: hp("5%"),
        textAlign: "center",
    },
    result: {
        width: '100%',
        padding: wp("2%"),
        flexDirection: "row",
        justifyContent: "flex-start",
        borderRadius: hp("2%"),
    },
    username: {
        fontSize: hp("2.5%"),
    },
    header: {
        padding: wp("2%"),
        fontSize: hp("5%"),
    },
    searchBar: {
        padding: wp("4%"),
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },
    toggles: {
        flexDirection: "row",
        gap: wp("1%"),
    },
    search: {
        width: wp("60%"),
        borderRadius: hp("1%"),
        height:hp("4%"),
    },
    toggleButton: {
        padding: wp("2%"),
        borderRadius: hp("1%"),
    },
    activeToggle: {
        backgroundColor: "#7A5C9E",
    }
});