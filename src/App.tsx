import React from 'react';
import logo from './logo.svg';

import './App.css';

import Splash from './Splash'
import Socials from './Socials'
import Card from './Card'
import Modal from './Modal'
import Footer from './Footer'


function App() {
  return (
      <div className="App">
        <Splash/>
        <div> <Card /> </div>
        <Footer />

      </div>
  );
}

export default App;
