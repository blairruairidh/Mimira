import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { View, StyleSheet, Text } from "react-native";
import gs from "../../util/GlobalStyles";

export default function Review({ review, setUser, setVersion, setISBN, setShowNav }) {
    const reviewDate = new Date(review.created_at);
    const currDate = new Date();

    const isSameDay = reviewDate.getFullYear === currDate.getFullYear && reviewDate.getMonth === currDate.getMonth && reviewDate.getDay === currDate.getDay;

    const displayDate = isSameDay ? reviewDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : reviewDate.toLocaleDateString();

    const parseContent = (content) => {
        const parts = content.split(/@\[([^\]]+)]/g);

        return parts.map((part, index) => {
            if(index % 2 === 1) {
                return (
                    <Text style={styles.mentionText} onPress={() => handleMentionPress(part)} key={index} >@{part}</Text>
                );
            }

            return <Text key={index}>{part}</Text>;
        });
    };

    const handleMentionPress = (mention) => {
        setVersion("User");
        setUser(mention);
    };

    return(
        <View style={[styles.card,gs.input]}>
            <View style={styles.top}>
                <Text style={[gs.bold, gs.header, styles.header]} onPress={() => handleMentionPress(review.username)} >{review.username}</Text>
                <Text style={[gs.text, styles.date, styles.text]} >{displayDate}</Text>
            </View>

            <View style={{flexDirection:"row",flexWrap:"wrap",justifyContent:"space-between"}}>
                <Text style={[gs.text, gs.subtitle, styles.text]} onPress={() => {
                    setVersion("Book");
                    setShowNav(false);
                    setISBN(review.isbn);
                }}>{review.title}</Text>
                <Text style={[gs.text, gs.subtitle, styles.text]}>{review.review}/5</Text> 
            </View>

            <Text style={[gs.text, gs.subtitle, styles.text]}>{parseContent(review.content)}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        padding: wp("4%"),
        borderRadius: hp("2%"),
        gap: hp("0.25%"),
    },
    top: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },
    date: {
        color: "#E6E1D999"
    },
    text: {
        fontSize: hp("2%"),
    },
    header: {
        fontSize: hp("2%"),
    },
    mentionText: {
        color: "#2A6DD8",
        fontSize: hp("2%"),
    },
});