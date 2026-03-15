import AsyncStorage from "@react-native-async-storage/async-storage";
import {Button, Text, View, Pressable} from "react-native";
import { useState, useEffect } from "react";
import gs from '../util/GlobalStyles';

export default function BookPage({book_parameter}) {
    const [book, setBook] = useState(book_parameter)

    return (
        <View>
            <Text>Book {book.title}</Text>
        </View>
    )
}