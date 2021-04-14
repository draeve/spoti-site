import React from 'react';
import logo from './images/logo.svg';

import './App.css';

import Splash from './components/Splash'
import Projects from './components/Projects'
import Experiences from './components/Experiences'
import Socials from './components/parts/Socials'
import Card from './components/parts/Card'
import Modal from './components/parts/Modal'
import Footer from './components/Footer'


function App() {
    return (
        <div className="App">
            <Splash/>
            <Projects/>
            <Experiences/>
            <div>
                <Card  image={ <img src="https://i.pinimg.com/236x/cc/91/af/cc91af01a05deebbbfe90a6c9fab9cb3.jpg" alt="whatever"/> } //insert a div dynamically created using image from whatever and the alt descrip from json
                    title={"project name"}
                       tagline={"tagline for project/experience"}
                       tags={"whatever tags"}
                />
            </div>
            <Footer/>

        </div>
    );
}

export default App;
