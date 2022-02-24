
import './TextCarousel.css'
import React from "react";
import Typed from "react-typed";

// https://mattboldt.github.io/typed.js/docs/

function TextCarousel() {
    return (
        <div className="typing-carousel-wrapper">
            <Typed
                strings={["Engineer", "Web Developer", "Graphic Designer", "Artist"]}
                shuffle
                typeSpeed={60}
                backSpeed={70}
                startDelay={500}
                backDelay={2000}

                loop
            />


        </div>
    )
}

export default TextCarousel