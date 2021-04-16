import React from 'react';

import './Linkbtn.css'


function Linkbtn(props: { content: any; link: any; type: any; }) {
    var content = props.content,
        link = props.link,
        btnType = props.type,
        classes = "modal-link-btn " + btnType;

    return(
        <a type="button" className={classes} href={link}>{content}</a>
    )
}

export default Linkbtn;