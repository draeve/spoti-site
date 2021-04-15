import React from 'react';
import swal from 'sweetalert';

import ProjectInfo from '../docs/projects.json'
import ExperienceInfo from '../docs/experience.json'
import ContentInfo from '../docs/content.json'

import './Topics.css';
import Card from './parts/Card'
import Modal from './parts/Modal'
import {setDefaults} from "sweetalert/typings/modules/options";

function handleClick(props: any | undefined) {
    return (
        <h1>props.name</h1>
    )
}

// integrate card click thing
function Topic(props: { section: any; header: any; }) {
    var section = props.section,
        header = props.header;


    var sectionContent = ContentInfo.filter(a => a.section == section)
    // @ts-ignore
    return (
        <section id={section} className="topic-wrapper">
            <div className="topic-header">{header}</div>

            <div className="card-wrapper">
                {sectionContent.map((topicInfo: { image: string; name: any; tagline: any; tags: any; }) => (
                        <div className="topic-card-container">
                            <Card handleClick={handleClick(topicInfo)}
                                  image={topicInfo.image}
                                  title={topicInfo.name}
                                  tagline={topicInfo.tagline}
                                  tags={topicInfo.tags}
                            />
                        </div>
                    )
                )}
            </div>
        </section>

    )
}

export default Topic;