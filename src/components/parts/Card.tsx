// @ts-ignore
import React, {createElement} from 'react';
import swal from 'sweetalert';

import './Card.css';
import Modal from './Modal'

function Card(props: { image: any; title: any; tagline: any; tags: any; }) {
    const image = props.image,
        title = props.title,
        tagline = props.tagline,
        tags = props.tags;

    return (
        <div className="topic-card">
            <div className="thumbnail">{image}</div>
            <p className="title">{title}</p>
            <p className="tagline">{tagline}</p>
            <div className="tags">{tags}</div>
        </div>
    )
}

export default Card;