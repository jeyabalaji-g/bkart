import React from 'react'
import '../components/AppointmentCard.css';

const ActivityCard = ({ activities }) => {
    
  return (<div>
        <span className='activity_head'>Recent Activities</span>
    <div style={{display:'flex',flexWrap:'wrap',gap:'10px'}}>
{activities ? (
    <>
    {activities.map((item)=>
        
            (
            <div className='activity-card' key={item.id}>
                <p className='activity_title'>
                  {item.icon}  {item.title}
                </p>
                <small>
                    {item.description}
                </small>
                <small style={{color:'#666',fontSize:'12px'}}>
                    {item.time}
                </small>
            </div>
          
        ))}
      </>
    ):(


               <h2 className="welcome_text">
    Loading Recent Activities...
  </h2> 
        )}
       
    </div>
    </div>
  )
}

export default ActivityCard