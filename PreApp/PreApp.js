import { createNativeStackNavigator } from "@react-navigation/native-stack";
import SplashScreen from './Splash';
import LoginScreen from './Login';
import SignupScreen from './Signup';
import { View, Text } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import gs from '../GlobalStyles';

const Stack = createNativeStackNavigator();

export default function PreApp(){
    return (
        <NavigationContainer>
            <Stack.Navigator initialRouteName="Splash" screenOptions={{headerStyle: {backgroundColor: "#14161B"}, headerTintColor: "#E6E1D9"}}>
                <Stack.Screen name="Splash" component={SplashScreen} options={{headerShown:false}}/>
                <Stack.Screen name="Login" component={LoginScreen} />
                <Stack.Screen name="Signup" component={SignupScreen} />
            </Stack.Navigator>
        </NavigationContainer>
    );
}