import AsyncStorage from "@react-native-async-storage/async-storage";
import {Text, View, Pressable, StyleSheet, ScrollView, Image} from "react-native";
import { useState, useEffect } from "react";
import gs from '../util/GlobalStyles';
import * as Icon from "../util/Icon";
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import CreateReview from "./CreateReview";

import BookPage from "./BookPage";
import FilterPage from './component/FilterPage';
import Scanner from "./Scanner";

export default function Library() {
    const [books, setBooks] = useState([]);
    const [currentFilter, setCurrentFilter] = useState("all");
    const [sortType, setSort] = useState("Default");
    const [bookForPage, setBookForPage] = useState(null);
    const [pageType, setPageType] = useState("Library");
    const [displayType, setDisplayType] = useState("Grid");
    const [sortDirection, setSortDirection] = useState("Asc");
    const [bookPageFlag, setBookPageFlag] = useState(false);
    // Helpers

    
    const postBookPageUpdate = (book, status) => {
        updateStatus(book, status);

        setBookPageFlag(false);

        updateAsyncLibrary();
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
                "isbn": "9780896083851",
                "title": "Yearning: race, gender, and cultural politics",
                "author": "bell hooks",
                "description": "bell hook's fourth book crosses disciplinary boundaries in major debates on postmodern theory, cultural criticism, and the politics of race and gender. She values postmodernism's insights while warning that the fashionable infatuation with 'discourse' about 'difference' is dangerously detachable from the struggle we must all wage against racism, sexism, and cultural imperialism.",
                "cover_link": "http://books.google.com/books/content?id=ICmNQgAACAAJ&printsec=frontcover&img=1&zoom=1&source=gbs_api",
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
                "cover_link": "http://books.google.com/books/content?id=vQMyEAAAQBAJ&printsec=frontcover&img=1&zoom=1&edge=curl&source=gbs_api",
                "status": "owned",
                "category": "literary classic",
                "date_published": 1847,
                "page_count": 409
            },
        ];

        await AsyncStorage.setItem('books', JSON.stringify(x));
        const stored = await AsyncStorage.getItem('books');

        setBooks(JSON.parse(stored));
    }

    const updateAsyncLibrary = async () => {
        await AsyncStorage.setItem('books', JSON.stringify(books));
        /*
        const stored = await AsyncStorage.getItem('books');
        let array = (JSON.parse(stored))
        console.log("4 " + stored)
        array.forEach(element => {
            console.log(element.title + " " + element.status);
        
        });
        */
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
            case "Default":
                let defaultArray = books;
                if (sortDirection === "Desc"){
                    defaultArray = defaultArray.reverse();
                }
                return defaultArray;
            case "Title":
                let titleArray = books.map(a => ({...a})).sort(function(a,b){return a.title.localeCompare(b.title);});
                if(sortDirection === "Desc"){
                    titleArray = titleArray.reverse();
                }
                return titleArray
            case "Author":
                let authorArray = books.map(a => ({...a})).sort(function(a,b){return a.author.localeCompare(b.author);});
                if(sortDirection === "Desc"){
                    authorArray = authorArray.reverse();
                }
                return authorArray
        }
    }

    useEffect(() => {
        refreshFromAsyncStorage();
    }, []);

    //console.log(bookForPage?.title);
    if (pageType === "Book") {
        return(
            <View>
                {bookForPage !== null ? <BookPage book={bookForPage} setBook={setBookForPage} setPageType={setPageType} setBookPageFlag={setBookPageFlag} postBookPageUpdate={postBookPageUpdate} /> : console.log("No book to display page for!")}
            </View>
        )
    } else if (pageType === "Create Review") {
        return (
            <View>
                <CreateReview book={bookForPage} setPageType={setPageType}/>
            </View>
        )
    }else if (pageType === "Filter"){
        return(
            <View>
                <FilterPage filter={currentFilter} setFilters={setCurrentFilter} setPageType={setPageType} setSort={setSort} sort={sortType} sortDirection={sortDirection} setSortDirection={setSortDirection}/>
            </View>
        )
    } else if (pageType === "Scan"){
        return(
            <View>
                <Scanner books={books} setBooks={setBooks} setPageType={setPageType} />
            </View>
        )
    }
    else if (pageType === "Library") {

        return(
            <View style={styles.container}>

                <View style={styles.controlsContainer}>
                    <Pressable onPress={() => {
                        setPageType("Filter");
                    }}>
                        <Icon.Filter width={wp("10%")} height={wp("10%")} fill={currentFilter !== "all" || sortType !== "Default" || sortDirection !== "Asc" ? "#E6E1D9" : "#00000000"}/>
                    </Pressable>

                    <Pressable onPress={() => setDisplayType(displayType === "Grid" ? "List" : "Grid")}>
                        { displayType === "Grid" ? (
                            <Icon.Grid width={wp("10%")} height={wp("10%")} />
                        ) : (
                            <Icon.List width={wp("10%")} height={wp("10%")} />
                        )}
                    </Pressable>

                    {/* <Button title="Filter For All" onPress={() => {   
                        setCurrentFilter("all"); // UPDATE FOR DYNAMIC
                    }}></Button>
                    <Button title="Filter For Owned" onPress={() => {   
                        setCurrentFilter("owned"); // UPDATE FOR DYNAMIC
                    }}></Button>
                    <Button title="Filter For Read" onPress={() => {   
                        setCurrentFilter("read"); // UPDATE FOR DYNAMIC
                    }}></Button>
                    <Button title="Sort Off" onPress={() => {   
                        setSort("Default"); // UPDATE FOR DYNAMIC
                    }}></Button>
                    <Button title="Sort Asc By Title" onPress={() => {   
                        setSort("title asc"); // UPDATE FOR DYNAMIC
                        }}></Button> */}
                </View>

                <ScrollView contentContainerStyle={[styles.booksContainer,displayType === "Grid" ? styles.grid : styles.list]}>
                    {displayType === "Grid" ? sortFunction(books).filter((b) => currentFilter === "all" ? true : b.status === currentFilter).map((b, i) => {
                        return(
                            <View key={i} style={[styles.gridItem, gs.card]}>
                                <Pressable onPress={ () => {
                                    setBookForPage(b);
                                    setPageType("Book");
                                    } }>
                                    <Image style={styles.cover} source={{uri:encodeURI(b.cover_link)}}/>
                                    <View style={styles.gridTextContainer}>
                                        <Text style={[gs.text, gs.header]}>{b.title}</Text>
                                        <Text style={[gs.text, gs.subtitle]}>{b.author}</Text>
                                    </View>
                                </Pressable>
                                
                                {/* <Text style={[gs.text, gs.subtitle]}>{b.isbn}</Text>
                                <Text style={[gs.text, gs.subtitle]}>{b.description}</Text>
                                <Text style={[gs.text, gs.subtitle]}>{b.cover_link}</Text>
                                <Text style={[gs.text, gs.subtitle]}>{b.status}</Text>
                                <Text style={[gs.text, gs.subtitle]}>{b.date_published}</Text>
                                <Text style={[gs.text, gs.subtitle]}>{b.page_count}</Text> */}
                            </View>
                        )
                    })
                        
                    : sortFunction(books).filter((b) => currentFilter === "all" ? true : b.status === currentFilter).map((b, i) => {
                        return(
                            <View key={i} style={[styles.listItem, gs.card]}>
                                <Pressable style={styles.listPressable} onPress={ () => {
                                    setBookForPage(b);
                                    setPageType("Book");
                                    } }>
                                    <Text style={[gs.text, gs.header]}>{b.title}</Text>
                                    <Text style={[gs.text, gs.subtitle]}>{b.author}</Text>
                                </Pressable>
                                
                                {/* <Text style={[gs.text, gs.subtitle]}>{b.isbn}</Text>
                                <Text style={[gs.text, gs.subtitle]}>{b.description}</Text>
                                <Text style={[gs.text, gs.subtitle]}>{b.cover_link}</Text>
                                <Text style={[gs.text, gs.subtitle]}>{b.status}</Text>
                                <Text style={[gs.text, gs.subtitle]}>{b.date_published}</Text>
                                <Text style={[gs.text, gs.subtitle]}>{b.page_count}</Text> */}
                            </View>
                        )})
                    }
                </ScrollView>
                
                {/* <Button title="Title" onPress={() => {   //  Add this button to book page
                    updateStatus(books[0], "reading"); // UPDATE FOR DYNAMIC
                }}></Button> */}
            
            <View style={styles.scanContainer}>
                <Pressable style={[gs.accent,styles.scanButton]} onPress={() => {
                        setPageType("Scan");
                    }}>
                        <Icon.Plus width={wp("15%")} height={wp("15%")} />
                </Pressable>
            </View>
            
            </View>
        )
    }
}

const styles = StyleSheet.create({
    controlsContainer:{
        padding: wp("4%"),
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },
    scanContainer:{
        position:"absolute",
        bottom:0,
        right:wp("2%"),
        flexDirection:"row",
        justifyContent:"flex-end",
        alignItems:"center",
    },
    container:{
        height:hp("80%"),
    },
    scanButton:{
        borderRadius:hp("2%"),
    },
    booksContainer:{
        padding:wp("2%"),
    },
    cover:{
        width:"100%",
        height:wp("60%"),
        borderTopLeftRadius:hp("1%"),
        borderTopRightRadius:hp("1%"),
    },
    gridItem:{
        width:"45%",
        borderRadius:hp("1%"),
    },
    grid:{
        flexDirection:"row",
        justifyContent:"space-between",
        width:wp("100%"),
        flexWrap:"wrap",
        gap:hp("2.5%")
    },
    gridTextContainer:{
        padding:wp("2%"),
    },
    listItem:{
        width:"100%",
        borderRadius:hp("2%"),
    },
    list:{
        flexDirection:"column",
        gap:hp("1%"),
    },
    listPressable:{
        flexDirection:"row",
        justifyContent:"flex-start",
        alignItems:"center",
        padding:hp("2%"),
        flexWrap:"wrap",
        gap:wp("3%"),
    }
})