import React from 'react';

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

    var startDate = new Date(start);
    //calculating the duration of time spent on a project/experience
    var msDiff, monthDiff, startMo, endMo, timeline;

    startMo = new Date(start).getMonth() + " " + new Date(start).getFullYear(); // for the actual content
    if (end === "present"){
        msDiff = new Date().getTime() - startDate.getTime() // current date - past date
        endMo = "Present"
    } else {
        msDiff = new Date(end).getTime() - new Date(start).getTime();
        endMo = new Date(end).getMonth() + " " + new Date(end).getFullYear();
    }

    console.log(msDiff)

    monthDiff = Math.floor(msDiff / (1000 * 60 * 60 * 24 * 30)); //duration of the project/exp

    console.log(monthDiff)

    timeline = startMo + " - " + endMo + "  •  " + monthDiff + " mo";
    return (
        <div className="modal-container">
            <div className="thumbnail-info-wrapper row">
                <div className="topic-cover col col-5">
                    <div className="cover-inner" style={{ backgroundImage: `url("${imgPath}")`}}/>
                </div>
                <div className="topic-header-info col col-7">
                    <p className="section-text">{section}</p>
                    <p className="topic-name">{name}</p>
                    <p className="tagline-text">{tagline}</p>
                    <div className="timeline">
                        <p>{timeline}</p>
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