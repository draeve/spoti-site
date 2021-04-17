import React from 'react';
import swal from 'sweetalert';

import './Modal.css';
import Linkbtn from "./Linkbtn";
import Tag from "./Tag";

function Modal(props: { image: any; section: any; name: any; tagline: any; start: any; end: any; links: any; description: any; tags: any; }) {
    var image = props.image,
        section = props.section,
        name = props.name,
        tagline = props.tagline,
        start = props.start,
        end = props.end,
        linksArr = props.links,
        description = props.description,
        tagArr = props.tags,
        imgPath = '/images/' + image;

    //swal("Hello World")

    console.log(linksArr)

    return (
        <div className="modal-container">
            <div className="thumbnail-info-wrapper row">
                <div className="topic-cover col">
                    <div className="cover-inner" style={{ backgroundImage: `url("${imgPath}")`}}/>
                </div>
                <div className="topic-header-info col">
                    <p className="section-text">{section}</p>
                    <p className="project-name">{name}</p>
                    <p className="tagline-text">{tagline}</p>
                    <div className="timeline">
                        <p>{start}</p>
                        <p>{end}</p>
                    </div>
                    <div className="topic-links">
                        {
                            Object.keys(linksArr).map((key)=> (
                                <Linkbtn content={key} link={linksArr[key]} type={key}/>
                            ))
                        }
                    </div>
                </div>
            </div>
            <div className="content-description">
                {description}
            </div>
            <div className="tags">
                {
                    //takes each individual tag found in the JSON file and turns it into a stylized div
                    tagArr.map( function(tag: string) {
                        var className=tag + "-tag";
                        return <Tag classes={className} tag={tag}/>
                    })
                }
            </div>
        </div>

    )
}

export default Modal;