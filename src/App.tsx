import React from 'react';
//import logo from './images/logo.svg';

import './App.css';

import Splash from './components/Splash'
import Topic from './components/Topic'


function App() {
    return (
        <div className="App">
            <Splash/>
            <Topic section="project" header="Top Projects"/>
            <Topic section="experience" header="Experience"/>
        </div>
    );
}

export default App;
