import React from 'react';
import { toast } from 'react-toastify';

const Task = ({task, inProgress, setInProgress, resolvedTasks, setresolvedTasks}) => {

    const handleCompleteTask = ()=>{
        const filteredTask = inProgress.filter(element => element.id != task.id)
        // console.log(filteredTask);
        setInProgress(filteredTask);
        setresolvedTasks([...resolvedTasks, task])
        toast(`${task.id} has been resolved`)
    }

    return (
        <div style={{ marginBottom:"5px", }} >
            <p style={{}}>{task.title}</p>
            <button onClick={handleCompleteTask} style={{color:"white", fontWeight:"bold"}} className="btn btn-success w-[95%]">Complete</button>
        </div>
    );
};

export default Task;