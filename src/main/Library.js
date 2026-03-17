import AsyncStorage from "@react-native-async-storage/async-storage";
import {Button, Text, View, Pressable} from "react-native";
import { useState, useEffect } from "react";
import gs from '../util/GlobalStyles';

import BookPage from "../main/BookPage";

export default function Library() {
    const [books, setBooks] = useState([]);
    const [currentFilter, setCurrentFilter] = useState("all");
    const [sortType, setSort] = useState("none");
    const [bookForPage, setBookForPage] = useState(null)
    // Helpers

    const renderBookPage = () => {
            if (bookForPage !== null) {
                return <BookPage book_parameter={bookForPage} />
            } 
        }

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
                "status": "read",
                "category": "XXX",
                "date_published": 1925,
                "page_count": 4
            },
            {
                "isbn": "978-0-89608-385-1",
                "title": "Yearning: race, gender, and cultural politics",
                "author": "bell hooks",
                "description": "bell hook's fourth book crosses disciplinary boundaries in major debates on postmodern theory, cultural criticism, and the politics of race and gender. She values postmodernism's insights while warning that the fashionable infatuation with 'discourse' about 'difference' is dangerously detachable from the struggle we must all wage against racism, sexism, and cultural imperialism.",
                "cover_link": "https://www.google.com",
                "status": "owned",
                "category": "Politics",
                "date_published": 1990,
                "page_count": 236
            },
            {
                "isbn": "9780141439556",
                "title": "Wuthering Heights",
                "author": "Emily Brontë",
                "description": "Lockwood, the new tenant of Thrushcross Grange, situated on the bleak Yorkshire moors, is forced to seek shelter one night at Wuthering Heights, the home of his landlord. There he discovers the history of the tempestuous events that took place years before. What unfolds is the tale of the intense love between the gypsy foundling Heathcliff and Catherine Earnshaw. Catherine, forced to choose between passionate, tortured Heathcliff and gentle, well-bred Edgar Linton, surrendered to the expectations of her class. As Heathcliff's bitterness and vengeance at his betrayal is visited upon the next generation, their innocent heirs must struggle to escape the legacy of the past.",
                "cover_link": "https://app.thestorygraph.com/books/eb0d6e9a-b79a-497e-bf65-b487eced2873",
                "status": "owned",
                "category": "literary classic",
                "date_published": 1847,
                "page_count": 409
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
    const sortFunction = (books) => {
        switch (sortType) {
            case "none":
                return books;
            case "title asc":
                const newArray = books.map(a => ({...a}));
                return newArray.sort(function(a,b){return a.title.localeCompare(b.title);})
        }
    }

    useEffect(() => {
        refreshFromAsyncStorage();
    }, []);

    //console.log(bookForPage?.title);
    if (bookForPage !== null) {
        return(
            <View>
                { renderBookPage() }
            </View>
        )
    } else {

        return(
            <View>

                <View>
                    <Button title="Filter For All" onPress={() => {   
                        setCurrentFilter("all"); // UPDATE FOR DYNAMIC
                    }}></Button>
                    <Button title="Filter For Owned" onPress={() => {   
                        setCurrentFilter("owned"); // UPDATE FOR DYNAMIC
                    }}></Button>
                    <Button title="Filter For Read" onPress={() => {   
                        setCurrentFilter("read"); // UPDATE FOR DYNAMIC
                    }}></Button>
                    <Button title="Sort Off" onPress={() => {   
                        setSort("none"); // UPDATE FOR DYNAMIC
                    }}></Button>
                    <Button title="Sort Asc By Title" onPress={() => {   
                        setSort("title asc"); // UPDATE FOR DYNAMIC
                        }}></Button>
                </View>
                {sortFunction(books).filter((b) => currentFilter === "all" ? true : b.status === currentFilter).map((b, i) => {
                    return(
                        <View key={i}>
                            <Pressable onPress={ () => {setBookForPage(b)} }>
                                <Text style={[gs.text, gs.subtitle]}>{b.title}</Text>
                                <Text style={[gs.text, gs.subtitle]}>{b.author}</Text>
                                <Text></Text>
                            </Pressable>
                            
                            {/* <Text style={[gs.text, gs.subtitle]}>{b.isbn}</Text>
                            <Text style={[gs.text, gs.subtitle]}>{b.description}</Text>
                            <Text style={[gs.text, gs.subtitle]}>{b.cover_link}</Text>
                            <Text style={[gs.text, gs.subtitle]}>{b.status}</Text>
                            <Text style={[gs.text, gs.subtitle]}>{b.date_published}</Text>
                            <Text style={[gs.text, gs.subtitle]}>{b.page_count}</Text> */}
                        </View>
                    )
                    
                })}
                
                {/* <Button title="Title" onPress={() => {   //  Add this button to book page
                    updateStatus(books[0], "reading"); // UPDATE FOR DYNAMIC
                }}></Button> */}
            </View>
        )
    }
}

// https://reactnative.dev/docs/images
// <Image source={{uri: 'https://reactjs.org/logo-og.png'}}
// style={{width: 400, height: 400}} />