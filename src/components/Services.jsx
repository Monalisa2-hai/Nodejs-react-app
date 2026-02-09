import React from"react";
import ServicesCard from "./ServicesCard";
export default function Services(){
    return(
        <section id="services" className ="services">
          <h2> Our Services</h2>
          <div className="serviceslist">
            <ServicesCard
             title="Report"
             description="Locate lost items and report"
             icon="ICON A" />
        <ServicesCard
             title="Retrieve"
             description="Look for lost items"
             icon="ICON B" />
        <ServicesCard
             title="Restore"
             description="March people with their items"
             icon="ICON C" />
          

          </div>
        </section>
    )
}