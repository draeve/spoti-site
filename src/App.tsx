import React, { useEffect } from 'react';
//import logo from './images/logo.svg';

import './App.css';
// import firebase from "firebase/app";
// import 'firebase/analytics'

import Splash from './components/Splash'
import Topic from './components/Topic'

function App() {
    // useEffect(() => {
    //     console.log(firebase);
    // }, []);
    return (
        <div className="App">
            <Splash/>
            <Topic section="highlights" header="Highlights"/>
            <Topic section="experience" header="Experience"/>
            <Topic section="project" header="Projects"/>
        </div>
    );
}

export default App;
