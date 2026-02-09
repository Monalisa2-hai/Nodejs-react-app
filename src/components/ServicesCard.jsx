import React from "react";

export default function ServicesCard({title,description,icon}){
    return(
        <div className="servicescard">
         <div className="servicesicon"> {icon}</div>
         <h3>{title}</h3>
         <p>{description}</p>

        </div>
    )
}