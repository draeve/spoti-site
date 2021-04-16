import React from 'react';
import swal from 'sweetalert';

import './Modal.css';
import Linkbtn from "./Linkbtn";

function Modal(props: { image: any; section: any; name: any; tagline: any; start: any; end: any; links: any; description: any; tags: any; }) {
    var image = props.image,
        section = props.section,
        name = props.name,
        tagline = props.tagline,
        start = props.start,
        end = props.end,
        links = props.links,
        description = props.description,
        tags = props.tags,
        imgPath = '/images/' + image;

    //swal("Hello World")

    return (
        <div className="modal-container">
            <div className="thumbnail-info-wrapper row">
                <div className="topic-cover col">
                    <div className="cover-inner" style={{ backgroundImage: `url("${imgPath}")`}}/>
                </div>
                <p className="section-text">{section}</p>
                <p className="project-name">{name}</p>
                <div className="timeline">
                    <p>{start}</p>
                    <p>{end}</p>
                </div>
                <div className="topic-links">
                    {
                        //takes each individual tag found in the JSON file and turns it into a stylized div
                        links.map( function(tag: string) {
                            //var className= tag + "-link";
                            return <p>{tag}</p>
                        })
                    }
                </div>
            </div>
            <div className="content-description">

            </div>
            <div className="tags">

            </div>
        </div>

    )
}

export default Modal;