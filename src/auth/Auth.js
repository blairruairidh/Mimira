import { useState } from "react";

import Splash from './Splash';
import Signup from './Signup';
import Login from './Login';

export default function Auth(props) {
    const [display, setDisplay] = useState("Splash");

    switch(display) {
        case "Splash":
            return (<Splash navigate={setDisplay} />);

        case "Login":
            return (<Login navigate={setDisplay} login={props.login}/>);

        case "Signup":
            return (<Signup navigate={setDisplay} login={props.login} />);
    }
}