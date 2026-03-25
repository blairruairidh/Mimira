import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { View, StyleSheet, FlatList, TextInput, Pressable, Text, Keyboard, TouchableWithoutFeedback } from "react-native";
import { useEffect, useState, useRef } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

import OtherUser from "./subpage/OtherUser";
import gs from "../util/GlobalStyles";
import ViewBook from "./component/ViewBook";
import Review from "./component/Review";
import Search from "./subpage/Search";
import ReviewsForBook from "./subpage/ReviewsForBook"

export default function Feed({ setShowNav }) {
    const [posts, setPosts] = useState([]);
    const [version, setVersion] = useState("Feed");
    const [user, setUser] = useState("");
    const [searchQuery, setSearchQuery] = useState("");
    const [searchType, setSearchType] = useState("user");
    const [loading, setLoading] = useState(false);
    const [hasMore, setHasMore] = useState(true);
    const [ISBN, setISBN] = useState("");
    const [book, setBook] = useState(null);
    const has_fetched = useRef(false); // Fixes useEffect firing twice, should only be an issue in development

    const getPosts = async () => {
        if(loading || !hasMore || has_fetched.current) return;

        setLoading(true);
        has_fetched.current = true;

        const seenPosts = posts.map(p => p.id);

        const user = await AsyncStorage.multiGet(["Username","AuthToken"]);

        fetch('https://devweb2025.cis.strath.ac.uk/cgb23164-nodejs/api/reviews/feed',{
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'User': user[0][1],
                'AuthToken': user[1][1],
            },
            body: JSON.stringify({
                'seen':seenPosts,
            })
        })
        .then(async resp => {
            if(resp.ok) {
                const data = await resp.json();

                if(data.reviews.length > 0) {
                    setPosts(prevPosts => {
                        const new_posts = [...prevPosts, ...data.reviews]; 
                        return new_posts;
                    });
                
                    if(data.reviews.length < 20) {
                        setHasMore(false);
                    }
                } 
                
                else{
                    setHasMore(false);
                }
            } 
            
            else {
                console.log(resp.status);
                console.log(resp);
            }
        })
        .finally(() => {
            setLoading(false);
        });
    }

    useEffect(() => {
        getPosts();
    }, []);

    const handleSearch = () => {
        if(searchQuery && searchType) {
            setVersion("Search");
            setShowNav(false);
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

    const renderVersion = () => {
        switch(version) {
            case "Feed":
                return(
                <TouchableWithoutFeedback onPress={onOuterPress} accessible={false} style={{height:"100%", flex:1}}>
                    <View>
                        <View style={styles.searchBar}>
                            <TextInput style={[styles.search, gs.card, gs.header, {fontSize:hp("2%")}]} placeholder="Search..." placeholderTextColor={"#e6e1d9cc"} value={searchQuery} onChangeText={setSearchQuery} onSubmitEditing={handleSearch} autoCapitalize='none' onPressIn={onInnerPress} allowFontScaling={false} />

                            <View style={styles.toggles}>
                                <Pressable onPress={() => setSearchType("user")} style={[styles.toggleButton, searchType === "user" ? styles.activeToggle : gs.card]} >
                                    <Text style={gs.header} >Users</Text>
                                </Pressable>

                                <Pressable onPress={() => setSearchType("book")} style={[styles.toggleButton, searchType === "book" ? styles.activeToggle : gs.card]}>
                                    <Text style={gs.header} >Books</Text>
                                </Pressable>
                            </View>
                        </View>

                        <FlatList
                                data={posts}
                                renderItem={({ item }) => <Review review={item} setUser={setUser} setVersion={setVersion} setISBN={setISBN} setShowNav={setShowNav} />}
                                keyExtractor={(item) => item.id.toString()}
                                onEndReached={getPosts}
                                onEndReachedThreshold={0.5}
                                contentContainerStyle={styles.feed}
                                style={[gs.card,{marginHorizontal:wp("2%"),borderRadius:hp("1%")}]}
                                ListFooterComponent={loading && <Text style={[gs.text,gs.header,{textAlign:"center",fontSize:hp("2%")}]}>Loading more posts...</Text>}
                        />
                    </View>
                </TouchableWithoutFeedback>
            );

            case "User":
                return (<OtherUser user={user} setUser={setUser} setVersion={setVersion} setISBN={setISBN} setShowNav={setShowNav} />);

            case "Search":
                    return (<Search type={searchType} query={searchQuery} navigation={setVersion} setUser={setUser} setISBN={setISBN} setType={setSearchType} setQuery={setSearchQuery} nav={setShowNav} setBook={setBook} />);
            
            case "Book":
                return (<ViewBook isbn={ISBN} setISBN={setISBN} setBook={setBook} navigation={setVersion} setShowNav={setShowNav} />);

            case "Reviews":
                return (<ReviewsForBook book={book} navigation={setVersion} setUser={setUser} nav={setShowNav} setISBN={setISBN} />)
        }
    }

    return(
        <View style={styles.feedContainer}>
            {renderVersion()}
        </View>
    );
}

const styles = StyleSheet.create({
    feed: {
        gap: hp("2%"),
        padding: wp("4%"),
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