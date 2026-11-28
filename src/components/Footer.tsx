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
                        <a href="mailto:hello@yuxiqin.ca">hello@yuxiqin.ca</a>
                    </div>
                    <Socials />
                </div>
                <div className="nav col col-6">
                    <ul>
                        <li>
                            <a href="#home">home</a>
                        </li>

                        <li>
                            <a href="#highlights">highlights</a>
                        </li>

                        <li>
                            <a href="#experience">experience</a>
                        </li>
                    </ul>
                </div>
            </div>
            <div className="resume-copyright-wrapper">
                <Resume text="resume" link="https://yuxiqin.ca/docs/YuxiQin_Resume_Nov2026.pdf" class="resume-btn"/>
                <p className="copyright-text">
                    <br/>
                    Handmade with 🤍 in Toronto, Canada
                    <br/>
                    <br/>
                    Copyright © {year} Yuxi Qin
                </p>
            </div>

        </div>
    )
}

export default Footer;