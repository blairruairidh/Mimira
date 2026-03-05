import { useState } from "react";
import { Button, FlatList, View, Text, StyleSheet } from "react-native";



export default function Bookstores(){
    
    const [bookstores, setBookstores] = useState([]);
    
    const OVERPASS_API_URL = 'https://overpass-api.de/api/interpreter';

    // Use overpass turbo for this stuff as it's terrible
    const fetchBookstores = async (latitude, longitude, radius) => {
        const query = `
            [out:json];
            (
                node["shop"="books"](around:${radius}, ${latitude}, ${longitude});
            );
            out body;
        `;

        const response = await fetch(OVERPASS_API_URL, {
            method: 'POST',
            // Why does only this work, i'm crine
            body: new URLSearchParams({ data: query }).toString()
        });

        if (!response.ok) {
            console.error('Error fetching bookstores:', response.statusText);
            return [];
        }

        const data = await response.json();
        return data.elements;
    };

    const getBookstores = async () => {
        //                               lat         long      radius (m)
        let temp = await fetchBookstores(55.864239, -4.251806, 1000);
        console.log(temp);
        setBookstores(temp);
        // Once get turn each element to marker at lat long, use callout to display info when marker clicked
        // Also have other info, talk about what to show, although no images
        // Also can make polygons or circle underneath where map called to do overlay radius
        // Might want to turn lat long into address as well
    }
    
    return(
        <View style={styles.container}>
            <Button title="Get Bookstores" onPress={getBookstores}></Button>
            {bookstores.map((store,i) => {
                console.log(store);
                return (
                    <View style={styles.item} key={i}>
                        <Text style={styles.title}>{store.tags?.name || 'Unnamed Bookstore'}</Text>
                    </View>
                )
            })}
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 50,
    },
    item: {
        padding: 10,
        backgroundColor: '#f9c2ff',
        marginVertical: 8,
        marginHorizontal: 16,
    },
    title: {
        fontWeight: 'bold',
    },
});
