// @ts-ignore
import React from 'react';

import './Socials.css';

function Socials() {
    return (
        <ul className="socials">
            <li className="social-object fa-stack fa-2x">
                <a href="https://www.linkedin.com/in/yuxiqin/" target="_blank">
                    <i className="fa fa-circle fa-stack-2x icon-background"/>
                    <i className="fab fa-linkedin-in fa-stack-1x social-icon"/>
                </a>
            </li>

            <li className="social-object fa-stack fa-2x">
                <a href="https://github.com/draeve" target="_blank">
                    <i className="fa fa-circle fa-stack-2x icon-background"/>
                    <i className="fab fa-github fa-stack-1x social-icon"/>
                </a>
            </li>

            <li className="social-object fa-stack fa-2x">
                <a href="https://www.instagram.com/y_xiiq/" target="_blank">
                    <i className="fa fa-circle fa-stack-2x icon-background"/>
                    <i className="fab fa-instagram fa-stack-1x social-icon"/>
                </a>
            </li>

            <li className="social-object fa-stack fa-2x">
                <a href="https://twitter.com/draeveee" target="_blank">
                    <i className="fa fa-circle fa-stack-2x icon-background"/>
                    <i className="fab fa-twitter  fa-stack-1x social-icon"/>
                </a>
            </li>

            <li className="social-object fa-stack fa-2x">
                <a href="mailto:contact@yuxiqin.ca" target="_blank">
                    <i className="fa fa-circle fa-stack-2x icon-background"/>
                    <i className="fas fa-envelope fa-stack-1x social-icon"/>
                </a>
            </li>
        </ul>
    )
}

export default Socials;