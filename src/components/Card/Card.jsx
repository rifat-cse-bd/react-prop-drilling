import React from 'react';
import { Calendar } from "lucide-react";
import { toast } from 'react-toastify';
import "./Card.css"



    const Card = ({ticket, inProgress, setInProgress}) => {
    const title = ticket.title;
    const description = ticket.description;
    const status = ticket.status;
    const ticketId = ticket.id;
    const priority = ticket.priority;
    const assignee = ticket.customer;
    const date = ticket.createdAt;

    const handleCard = (ticket)=>{
      // console.log(ticket)

      if(inProgress.length!==0){
        const contains = inProgress.find(element => element.id == ticket.id)
        if(contains){
          toast(`${ticket.id} Already Added`);
          return
       }
      }
      
      const newArr = [...inProgress, ticket]
      setInProgress(newArr)
      toast(`${ticket.id} Succesfully Added`);


    }


    return (
         <div onClick={() => handleCard(ticket)} className="card w-full max-w-xl bg-base-100 border border-solid border-primary/40 shadow-sm">
              <div className="card-body gap-3 p-5">
                {/* Header */}
                <div className="flex items-start justify-between gap-3">
                  <h2 className="card-title text-base font-semibold text-base-content">
                    {title}
                  </h2>
                  <div className="badge badge-success badge-outline gap-1.5 bg-success/10 border-success/30 py-3 px-3 whitespace-nowrap">
                    <span className="w-2 h-2 rounded-full bg-success inline-block" />
                    <span className="text-success font-medium">{status}</span>
                  </div>
                </div>
        
                {/* Description */}
                <p className="text-sm text-base-content/60 leading-relaxed line-clamp-2">
                  {description}
                </p>
        
                {/* Footer */}
                <div className="flex items-center justify-between pt-2 text-sm">
                  <div className="flex items-center gap-3">
                    <span className="text-base-content/50 font-medium">{ticketId}</span>
                    <span className="text-error font-semibold tracking-wide text-xs">
                      {priority}
                    </span>
                  </div>
        
                  <div className="flex items-center gap-4 text-base-content/60">
                    <span>{assignee}</span>
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-4 h-4" />
                      {date}
                    </span>
                  </div>
                </div>
              </div>
         </div>
    );
};

export default Card;