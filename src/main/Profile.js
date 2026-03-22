import { View, StyleSheet, Text, Pressable, Alert } from "react-native";
import { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';


export default function Profile({ username}) {
    const [userData, setUserData] = useState(null);
    const [userReviews, setUserReviews] = useState([]);
    const [username, setUsername] = useState(username);
    const [currentBadge, setCurrentBadge] = useState(null);

}
