
import './TextCarousel.css'
import React from "react";

function TextCarousel() {
    const roles = ["Engineer", "Student", "Web Developer", "Graphic Designer", "Artist"];
    const typingDelay = 150;
    const erasingDelay = 50;
    const newTextDelay = 2000;
    let arrayIndex = 0;
    let charIndex = 0;

    //
    // function erase() {
    //     if (charIndex > 0){
    //         if (!cursorSpan.classList.contains("typing")) cursorSpan.classList.add("typing");
    //         typedTextSpan.textContent = finishSentence[arrayIndex].substr(0, charIndex-1);
    //         charIndex--;
    //         setTimeout(erase, erasingDelay);
    //     }
    //     else{
    //         cursorSpan.classList.remove("typing");
    //         arrayIndex++;
    //         if (arrayIndex >= finishSentence.length) arrayIndex = 0;
    //         setTimeout(type, parseInt(newTextDelay / 4));
    //     }
    // }
    //
    // function type(){
    //     if (charIndex < finishSentence[arrayIndex].length){
    //         if (!cursorSpan.classList.contains("typing")) cursorSpan.classList.add("typing");
    //         typedTextSpan.textContent += finishSentence[arrayIndex].charAt(charIndex);
    //         charIndex++;
    //         setTimeout(type, typingDelay);
    //     }
    //     else{
    //         cursorSpan.classList.remove("typing");
    //         setTimeout(erase, newTextDelay);
    //     }
    // }

    return (
        <p>
            <span>

            </span>

            <span>

            </span>

        </p>
    )
}

export default TextCarousel