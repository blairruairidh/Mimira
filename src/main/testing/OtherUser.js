import { Text, View } from "react-native";

export default function OtherUser({ user }) {
    console.log(user);
    
    return(
        <View>
            <Text>Hello {user}</Text>
        </View>
    )
}