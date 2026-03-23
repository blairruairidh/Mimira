import Review from "../component/Review";
import { useState, useEffect, useRef } from "react";
import { Text, View, FlatList, Pressable, StyleSheet } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Icon from "../../util/Icon";
import gs from "../../util/GlobalStyles";
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';


export default function ReviewsForBook({book, setBook, navigation, setUser, nav, setVersion}) {
    // Get reviews for book
    // display them 
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(false);
    const [hasMore, setHasMore] = useState(true);
    const has_fetched = useRef(false); // Fixes useEffect firing twice, should only be an issue in development

    const getPosts = async () => {
        if(loading || !hasMore || has_fetched.current) return;

        setLoading(true);
        has_fetched.current = true;

        const seenPosts = posts.map(p => p.id);

        if (book === null) {
            navigation("Book")
        }

        const user = await AsyncStorage.multiGet(["Username","AuthToken"]);

        fetch(`https://devweb2025.cis.strath.ac.uk/cgb23164-nodejs/api/reviews/i`,{
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'User': user[0][1],
                'AuthToken': user[1][1],
            },
            body: JSON.stringify({
                'isbn':book.isbn,
                'seen':seenPosts,
                'limit':20,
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


    return(
        <View style={{gap:hp("2%")}}>
            <View style={styles.backContainer}>
                <Pressable onPress={() => {
                    navigation("Book");
                    }}>
                    <Text style={[gs.header, styles.back]}>
                        <Icon.Close />
                    </Text>
                </Pressable>
            </View>
            <View style={styles.textContainer}>
                <Text style={[gs.header,gs.text, styles.label]}>{book.title}</Text>
                <Text style={[gs.header,gs.text, styles.label]}>{book.author}</Text>
            </View>
            <View>
            <Text style={[gs.text,gs.header,{fontSize:hp("3%"), marginLeft:wp("2%")}]}>Reviews:</Text>
            <FlatList
                    data={posts}
                    renderItem={({ item }) => <Review review={item} setUser={setUser} setVersion={setVersion} setBook={setBook} setShowNav={nav} />}
                    keyExtractor={(item) => item.id.toString()}
                    onEndReached={getPosts}
                    onEndReachedThreshold={0.5}
                    contentContainerStyle={[styles.feed]}
                    style={[gs.card,{marginHorizontal:wp("2%"),borderRadius:hp("1%")}]}
                    ListFooterComponent={loading && <Text style={[gs.text,gs.header,{textAlign:"center", fontSize:hp("2%")}]}>Loading more posts...</Text>}
            />
            </View>
        </View>
    );

    
}

 const styles = StyleSheet.create({
    label:{
        fontSize:hp("3%"),
        textAlign:"center",
    },
    textContainer:{
        alignItems:"center",
        justifyContent:"center",
        gap:hp("1%")
    },
    feed: {
        gap: hp("2%"),
        padding: wp("2%"),
    },
 })