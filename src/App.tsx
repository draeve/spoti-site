import React from 'react';
import logo from './images/logo.svg';

import './App.css';

import Splash from './components/Splash'
import Socials from './components/parts/Socials'
import Card from './components/parts/Card'
import Modal from './components/parts/Modal'
import Topic from './components/Topic'
import Footer from './components/Footer'
import ProjectInfo from './docs/projects.json'
import ExperienceInfo from './docs/experience.json'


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
