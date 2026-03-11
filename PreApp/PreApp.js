import SplashScreen from './Splash';
import LoginScreen from './Login';
import SignupScreen from './Signup';
import { useState } from "react";

export default function PreApp(props){
    const [display, setDisplay] = useState("Splash");

    switch(display) {
        case "Splash":
            return (<SplashScreen navigate={setDisplay} />)

        case "Login":
            return (<LoginScreen navigate={setDisplay} login={props.login}/>);

        case "Signup":
            return (<SignupScreen navigate={setDisplay} login={props.login} />);
    }
}