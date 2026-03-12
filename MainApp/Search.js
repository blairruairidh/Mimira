import { Text, View } from "react-native";

export default function Search({ type, query }){
    return(
        <View>
            <Text>Type: {type}, Query: {query} </Text>
        </View>
    )
}