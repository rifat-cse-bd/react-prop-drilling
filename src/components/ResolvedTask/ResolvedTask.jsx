import React from 'react';
import "./ResolvedTask.css"
const ResolvedTask = ({task}) => {
    return (
        <div className="resolved-task">
            <p>{task.title}</p>
        </div>
    );
};

export default ResolvedTask;