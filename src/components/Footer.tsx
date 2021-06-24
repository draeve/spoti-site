//Copyright © Yuxi Qin - Check me out at yuxiqin.ca

import React from 'react';
import './Footer.css';

import Resume from './parts/Resume'
import Socials from './parts/Socials'

function Footer() {

    const current = new Date();
    const year = `${current.getFullYear()}`;

    return (
        
        <div className="footer">
            <div className="contact-nav-wrapper row">
                <div className="contact col col-6">
                    <div className="email-link">
                        <a href="mailto:contact@yuxiqin.ca">contact@yuxiqin.ca</a>
                    </div>
                    <Socials />
                </div>
                <div className="nav col col-6">
                    <ul>
                        <li>
                            <a href="#home">home</a>
                        </li>

                        <li>
                            <a href="#experience">experience</a>
                        </li>

                        <li>
                            <a href="#project">top projects</a>
                        </li>
                    </ul>
                </div>
            </div>
            <div className="resume-copyright-wrapper">
                <Resume />
                <p className="copyright-text">
                    <br/>
                    Handmade with React and 🤍
                    <br/>
                    <br/>
                    Copyright © {year} Yuxi Qin
                </p>
            </div>
        </div>
    )
}

export default Footer;