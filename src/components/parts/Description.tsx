//Copyright © Yuxi Qin - Check me out at yuxiqin.ca
import React from 'react';

import './Description.css'
import Linkbtn from "./Linkbtn";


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
    } else if (type === "video") {
        return (
            <div className="yt-container">
                <iframe src={`https://www.youtube-nocookie.com/embed/${content}`}
                        className="yt-video"
                        title="YouTube video player" frameBorder="0"
                        allow="autoplay; encrypted-media;"
                        allowFullScreen/>
            </div>
        )
        //look into imgur embedding - blockquote fix - https://stackoverflow.com/questions/60577345/imgur-embed-does-not-show-image-in-angular-web-app
    } else if (type === "link"){
        return( <a href={content[1]} className=" descrip-text-inline descrip-text">{content[0]}</a>
        )
    } else if (type === "style") {
        return (
            <p className={content[1] + " descrip-text-inline descrip-text"}>{content[0]}</p>
        )
    } else if (type === "styleBlock") {
        var styleBlockArr = content;
        return (
            <div className="descrip-text">
                {
                    Object.keys(styleBlockArr).map((key)=> (
                        <p className={key + " descrip-text-inline"}>{styleBlockArr[key]}</p>
                    ))
                }
            </div>
        )
    } else {
        return (<div/>)
    }
}

export default Description;