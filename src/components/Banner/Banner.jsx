import React from 'react';
import "./Banner.css"
const Banner = ({inProgress, resolvedTasks}) => {

    // console.log(inProgress)
    return (
        <div className="banner-container">
            <div className='left-banner'>
                <p>In-Progress</p>
                <p style={{fontSize:"50px"}}>{inProgress.length}</p>
            </div>
            <div className='right-banner'>
                <p>Resolved</p>
                <p style={{fontSize:"50px"}}>{resolvedTasks.length}</p>
            </div>
        </div>
    );
};

export default Banner;