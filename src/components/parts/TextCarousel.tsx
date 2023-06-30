
import './TextCarousel.css'
import React from "react";
import Typewriter from 'typewriter-effect';

// https://mattboldt.github.io/typed.js/docs/
// this looks like it's no longer supported??? just throws an error whenver i try to use it
// look into implementing this one instead
// https://npm.io/package/typewriter-effect

function TextCarousel() {
    return (
        <div className="typing-carousel-wrapper">
            <Typewriter
                options={{
                    strings: ["She/They","Computer Engineering Student", "Web Developer", "UI/UX Designer", "Hackathon Organizer", "Automation Engineer", "Hobbyist"],
                    autoStart: true,
                    loop: true,
                    delay: 120,
                    deleteSpeed: 70,
                }}
            />
        </div>
    )
}

export default TextCarousel