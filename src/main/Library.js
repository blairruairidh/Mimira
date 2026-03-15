import AsyncStorage from "@react-native-async-storage/async-storage";
import {Button, Text, View} from "react-native";
import { useState, useEffect } from "react";

export default function Library() {
    const [books, setBooks] = useState([]);

    // Helpers

    const refreshFromAsyncStorage = async () => {
        const x = [
            {
                "isbn": "12-13-3425",
                "title": "Title",
                "author": "Some guy",
                "description": "XXX",
                "cover_link": "https://www.google.com",
                "status": "owned",
                "category": "SOF",
                "date_published": 1920,
                "page_count": 0
            },
            {
                "isbn": "34-56-132135",
                "title": "Title 2",
                "author": "Some guy 2",
                "description": "EEE",
                "cover_link": "https://www.youtube.com",
                "status": "WFGF",
                "category": "XXX",
                "date_published": 1925,
                "page_count": 4
            }
        ];

        await AsyncStorage.setItem('books', JSON.stringify(x));
        const stored = await AsyncStorage.getItem('books');

        setBooks(JSON.parse(stored));
    }

    const getBook = (isbn) => {
        const specific_book = books.filter(e => isbn === e.isbn);
        return specific_book ? specific_book[0] : [];
    }

    const getBookByStatus = (status) => {
        // const statuses = ["owned", "read",  "reading"];

        if(status === "all") {
            return books;
        }

        return books.filter(b => b.status === status);
    }

    const addBook = (book) => {
        book.status = "owned";
        setBooks(prevBooks => [...prevBooks, book]);
    }

    const updateStatus = (book, status) => {
        setBooks(books.map(b => {
            if(b.isbn === book.isbn) {
                b.status = status;
                return b;
            }

            else {
                return b;
            }
        }));
    }

    useEffect(() => {
        refreshFromAsyncStorage();
    }, []);

    return(
        <View>
            {books.map((b, i) => {
                return(
                    <View key={i}>
                        <Text>{b.isbn}</Text>
                        <Text>{b.title}</Text>
                        <Text>{b.author}</Text>
                        <Text>{b.description}</Text>
                        <Text>{b.cover_link}</Text>
                        <Text>{b.status}</Text>
                        <Text>{b.date_published}</Text>
                        <Text>{b.page_count}</Text>
                    </View>
                )
            })}

            <Button title="Title" onPress={() => {
                updateStatus(books[0], "reading"); // UPDATE FOR DYNAMIC
            }}></Button>
        </View>
    )
}