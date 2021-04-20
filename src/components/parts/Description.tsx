import React from 'react';

import './Description.css'


// when adding different paragraphs/text things, just add an additional space cus that's technically a different key and i'm lazy
function Description(props: { type: any; content: any; }){
    var type = props.type.trim(),
        content = props.content,
        imgPath;

    if (type === "text"){
        return ( <p className="descrip-text">{content}</p> )
    } else if (type === "image") {
        imgPath = '/images/description/' + content;
        return (<div className="descrip-image-wrapper">
                    <div className="descrip-image" style={{backgroundImage: `url("${imgPath}")`}}/>
                </div>
        )
    } else {
        return (<div/>)
    }
}

export default Description;