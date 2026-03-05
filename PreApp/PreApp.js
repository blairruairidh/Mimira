import { createNativeStackNavigator } from "@react-navigation/native-stack";
import SplashScreen from './Splash';
import LoginScreen from './Login';
import SignupScreen from './Signup';
import { NavigationContainer } from "@react-navigation/native";
import gs from '../GlobalStyles';
import { View } from "react-native";
import { useState } from "react";

const Stack = createNativeStackNavigator();

export default function PreApp(props){
    const [display, setDisplay] = useState("Splash");
    
    if (display === "Splash"){
        return (<SplashScreen navigate={setDisplay} />);
    } else if (display === "Login"){
        return (<LoginScreen navigate={setDisplay} login={props.login}/>);
    } else if (display === "Signup"){
        return (<SignupScreen login={props.login} />)
    }
}