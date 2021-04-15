import React from 'react';

import './Splash.css';
import Socials from './parts/Socials'
import Resume from './parts/Resume'

function Splash() {

    // https://css-tricks.com/snippets/css/typewriter-effect/
    // for the role item - have the thing type it out occasionaly, cycling between: web developer, graphic designer,
    //https://tilomitra.github.io/infinite/
    //maybe make a loading screen?
    return (
        <section id="home" className="splash-intro">
            <div className="row">
                <div className="col col-sm pfp-holder">
                    <div className="pfp"/>
                </div>
                <div className="col col-md profile-descrip">
                    <p className="role profile-item">WEB DEVELOPER</p>

                    <p className="name profile-item">Yuxi Qin</p>
                    <p className="blurb profile-item">insert tagline about who i am, what i do, and what i’m passionate about lol, all that jazz and yeahhhh good stuff!!!</p>
                </div>
            </div>

            <div className="row">
                <div className="col col-sm resume-btn-holder">
                    <Resume />
                </div>
                <div className="col col-md socials-holder">
                    <Socials />
                </div>
            </div>
        </section>
    )
}

export default Splash;