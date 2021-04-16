import React from 'react';

import './Tag.css'
function Tag(props: { classes: any; tag: any; }) {
    var classes = props.classes,
        content = props.tag;
    return(
        <div className={classes}>{content}</div>
    )
}

export default Tag;