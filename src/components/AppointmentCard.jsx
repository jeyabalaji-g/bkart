import React ,{useState,useEffect} from 'react'
import './AppointmentCard.css'

const AppointmentCard = ({ apptData }) => {
    const [filteredData, setFilteredData] = useState(apptData);
    const [searchName, setSearchName] = useState("");

    const handleChange = (value) => {
        const filtered = apptData.filter((appointment) =>
          appointment.patientName.toLowerCase().includes(value.toLowerCase())
        );
        setFilteredData(filtered);
        setSearchName(value);
      };
      useEffect(()=>
    {
setFilteredData(apptData);
    },[apptData])
  return (<>    <div>
   
<h2 className='appointment-title'>Upcoming Appintments</h2>
 </div>
 <div>
    <span>Search Appointments</span>
<input type="text" placeholder='Search' onChange={(e) => handleChange(e.target.value)} className='search_input_appt'/>
    </div>
    <div>
    <div className="table-card">
   
    <table className="appointment-table">
        <thead>
            <tr>
                <th>Patient Name</th>
                <th>Date & Time</th>
                <th>Department</th>
                <th>Doctor</th>
                 <th>Status</th>
            </tr>
        </thead>

        <tbody>
{filteredData   ? (
    <>
            {filteredData && filteredData.map((appointment,i) => (
                <tr key={i}>
                    <td>{appointment.patientName}</td>
                    <td>{appointment.time}</td>
                    <td>{appointment.department}</td>
                    <td>{appointment.doctorName}</td>
                    <td>{appointment.status}</td>
                </tr>
            ))}
            </>
               
            ):(

               <h2 className="welcome_text">
    Loading Appointments...
  </h2> 
        )}

        </tbody>
    </table>
</div>
    </div>
    </>

  )
}

export default AppointmentCard