// @ts-ignore
import React from 'react';// Require context image folder
import swal from 'sweetalert';

import './Card.css';
import Modal from './Modal'
import ProjectInfo from "../../docs/projects.json";


//const images = require.context('./images', true);
//https://stackoverflow.com/questions/41947474/dynamically-loading-local-images-with-reactjs
function Card(props: { image: string; title: any; tagline: any; tags: any | undefined;
handleClick: any | undefined;}) {
    const image = props.image,
        title = props.title,
        tagline = props.tagline,
        tagArr = props.tags,
    handleClick = props.handleClick,
    imgPath = '/images/' + image;


    var imgStyle = {
        backgroundImage: `url(${imgPath}) !important`
    };

    console.log(imgStyle);

    //<img src={require(`${imgPath}`)} />
    //find a way to dynamically import images
    return (
        <div className="topic-card" onClick={handleClick}>
            <div className="thumbnail">
                <div className="thumbnail-inner" style={{ backgroundImage: `url("${imgPath}")`, height: 100, width: 100 }}/>

            </div>

            <div className="topic-info">

                <p className="title">{title}</p>
                <p className="tagline">{tagline}</p>

                <div className="tags">{

                    //takes each individual tag found in the JSON file and turns it into a stylized div
                    tagArr.map( function(tag: string) {
                        var className=tag + "-tag";
                        return <div className={className}>{tag}</div>
                    })
                }
                </div>
            </div>

        </div>
    )
}

function parseTags(props: any[]){

    return (
        props.map(tag => (
                <div>tag
                </div>
            )
        )
    )

}

export default Card;
