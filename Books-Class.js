import AsyncStorage from '@react-native-async-storage/async-storage';

// Library class stores books from local async storage


// refreshFromAsyncStorage reads all books in async storage into the class
// getSpecificbook takes a unique identifier and returns all the information for that book
// get allBooks returns cover, title, author, isbn for all the books
// getBooksForCategory takes a category and returns cover, title, author, isbn for all the books that fit that category

class Books {
    books = [];
    constructor() {
        refreshFromAsyncStorage();
    };

  
    async refreshFromAsyncStorage() {
        const stored = await AsyncStorage.getItem('books');
        this.books = stored.slice();
    }

   getSpecificBook(unique_identifier) {
        this.books.forEach(element => {
            if (unique_identifier == element.getItem("isbn")) {   // FIXME: change to unique identifier 
                return element
            }
        });
    }

    get allBooks() {
        return_books = [];
        this.books.forEach(element => {
            id = element["isbn"];
            title = element["title"];
            author = element["author"];
            cover = element["cover"];
            
            book = {
                "id":id,
                "title":title,
                "author":author,
                "cover":cover,
            };

            return_books.push(book);
        })

        return return_books;
    }

    getBooksForCategory(category) {
        category = category.toLowerCase()
        if (category === "all") {
            return this.allBooks()
        } else if (category != "owned" || category != "read" || category != "reading") {
            return []
        }

        return_books = [];
        this.books.forEach(element => {
            if (element.getItem(category) == true) {
                id = element["isbn"];
                title = element["title"];
                author = element["author"];
                cover = element["cover"];
            
                book = {
                    "id":id,
                    "title":title,
                    "author":author,
                    "cover":cover,
                };

                return_books.push(book);
            }
        });
        return return_books;
    }

}