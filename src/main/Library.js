import AsyncStorage from "@react-native-async-storage/async-storage";
import {Text, View, Pressable, StyleSheet, ScrollView, Image} from "react-native";
import { useState, useEffect } from "react";
import gs from '../util/GlobalStyles';
import * as Icon from "../util/Icon";
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

import CreateReview from "./subpage/CreateReview";
import BookPage from "./subpage/BookPage";
import FilterPage from './component/FilterPage';
import Scanner from "./subpage/Scanner";

export default function Library({setShowNav}) {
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

    const renderLibrary = () => {
        if(books === null){
            return (
                <Text style={[gs.header, gs.text]}>You have no books in your library, scan a book to start.</Text>
            );
        }
        const filteredBooks = sortFunction(books).filter((b) => currentFilter === "all" ? true : b.status === currentFilter);
        if(filteredBooks.length === 0){
            return(
                <Text style={[gs.header, gs.text]}>No books in your library match the filters.</Text>
            );
        }

        if(displayType === "Grid"){
            return (filteredBooks.map((b, i) => {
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
                    </View>
                )
            }))
        }
        else if (displayType === "List"){
            return (filteredBooks.map((b, i) => {
                return(
                    <View key={i} style={[styles.listItem, gs.card]}>
                        <Pressable style={styles.listPressable} onPress={ () => {
                            setBookForPage(b);
                            setPageType("Book");
                            } }>
                            <Text style={[gs.text, gs.header]}>{b.title}</Text>
                            <Text style={[gs.text, gs.subtitle]}>{b.author}</Text>
                        </Pressable>
                    </View>
                )}))
        }
    }

    //console.log(bookForPage?.title);
    if (pageType === "Book") {
        return(
            <View>
                {bookForPage !== null ? <BookPage pageType={pageType} book={bookForPage} setBook={setBookForPage} setShowNav={setShowNav} setPageType={setPageType} setBookPageFlag={setBookPageFlag} postBookPageUpdate={postBookPageUpdate} /> : console.log("No book to display page for!")}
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
                    {renderLibrary()}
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