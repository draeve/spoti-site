import React from 'react';

import './Resume.css'

//set up the stuff and css using this
//https://stackoverflow.com/questions/796087/make-a-div-into-a-link

function Resume() {
    return(
        <a type="button" className="resume-btn" href="/docs/Yuxi Qin - Resume.pdf">resume</a>
    )
}

export default Resume;