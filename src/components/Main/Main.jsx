import React, { use } from 'react';
import Card from "../Card/Card"
import "./Main.css"
import Task from "../Task/Task"
import ResolvedTask from '../ResolvedTask/ResolvedTask';

const Main = ({jsonPromise , inProgress, setInProgress, resolvedTasks, setresolvedTasks}) => {
    const tickets = use(jsonPromise);
    // console.log(tickets);
    return (
        <div className="main-container">
            <div className="tickets">
                <h6 style={{fontWeight:'bold', color:"#34485A"}}>Customer Tickets</h6>
                <div className="cards">
                    {
                       tickets.map(ticket => <Card key={ticket.id} inProgress={inProgress} setInProgress={setInProgress}  ticket={ticket} ></Card>)
                    }
                </div>
                
            </div>
            <div className="tasks">
                <div className="added-task">
                  <h6 style={{fontWeight:'bold', color:"#34485A"}}>Task Status</h6>
                  {
                    inProgress.length == 0 ? <p>Select a ticket to add to Task Status</p>:
                    inProgress.map(task => <Task key={task.id} task={task} inProgress={inProgress} setInProgress={setInProgress} resolvedTasks={resolvedTasks} setresolvedTasks={setresolvedTasks} ></Task>)
                  }
                </div>
                <div className="resolved-tasks">
                  <h6 style={{fontWeight:'bold', color:"#34485A"}}>Resolved Task</h6>
                  {
                    resolvedTasks.length == 0 ? <p>No resolved tasks yet.</p>:
                    resolvedTasks.map(task => <ResolvedTask key={task.id} task={task} ></ResolvedTask>)

                  }
                </div>
                
            </div>
            
        </div>
    );
};

export default Main;