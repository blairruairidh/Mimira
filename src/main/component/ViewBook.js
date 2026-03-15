import { Text, View } from "react-native";

export default function ViewBook({ book }) {
    return(
        <View>
            <Text>Book: {book}</Text>
        </View>
    );
}