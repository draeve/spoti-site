//Copyright © Yuxi Qin - Check me out at yuxiqin.ca
import React from 'react';

import Swal2 from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content'

import ContentInfo from '../docs/content.json'

import './Topics.css';
import Card from './parts/Card'
import Modal from './parts/Modal'

const Swal = withReactContent(Swal2)

    //     swal( {
    //         buttons: [false, false],
    //         content: (
    //             <Modal image={props.image}
    //                    section={props.section}
    //                    name={props.name}
    //                    tagline={props.tagline}
    //                    start={props.start}
    //                    end={props.end}
    //                    links={props.links}
    //                    description={props.description}
    //                    tags={props.tags}
    //             />
    //         )
    //     }
    // );

    // swal({
    //     showConfirmButton: false,
    //     showCloseButton: true,
    //     showCancelButton: false,
    //     html: htmlContent,
    //     showClass: {
    //         popup: 'animated fadeIn faster',
    //     },
    //     hideClass: {
    //         popup: 'animated fadeOut faster',
    //     }

// integrate card click thing
function Topic(props: { section: any; header: any; }) {
    var section = props.section,
        header = props.header;


    //sorting the things by date
    function custom_sort(a: { end: string | number | Date; }, b: { end: string | number | Date; }) {
        var a_newEnd = (a.end === "present") ? (new Date().getTime()) : (a.end);
        var b_newEnd = (b.end === "present") ? (new Date().getTime()) : (b.end);

        return new Date(b_newEnd).getTime() - new Date(a_newEnd).getTime();
    }

    ContentInfo.sort(custom_sort);

    var sectionContent = ContentInfo.filter(a => a.section === section);

    return (
        <section id={section} className="topic-wrapper">
            <div className="topic-header">{header}</div>

            <div className="card-wrapper">
                {sectionContent.map((topicInfo) => (
                        <div className="topic-card-container" onClick={ () => {

                            var modalContent =
                                <Modal image={topicInfo.image}
                                       section={topicInfo.section}
                                       name={topicInfo.name}
                                       tagline={topicInfo.tagline}
                                       start={topicInfo.start}
                                       end={topicInfo.end}
                                       links={topicInfo.links}
                                       description={topicInfo.description}
                                       tags={topicInfo.tags}
                                />;


                            return (
                                Swal.fire({
                                    width: 900,
                                    background: 'linear-gradient(180deg, rgba(94, 217, 206, 0.3) 0%, rgba(255, 255, 255, 0) 30%), #191919',
                                    html: modalContent,
                                    showConfirmButton: false,
                                    showCloseButton: true,
                                    showCancelButton: false,

                                })
                            )

                        }}>
                            <Card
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