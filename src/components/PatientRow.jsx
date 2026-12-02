import React,{useState,useEffect} from 'react'
import './../components/css/Patient.css';
import { IoEyeSharp } from "react-icons/io5";
import { IoMdEyeOff } from "react-icons/io";
import { BsTrashFill } from "react-icons/bs";
import { PiNotePencilFill } from "react-icons/pi";
import { FaRegCheckCircle } from "react-icons/fa";
import { IoMdCloseCircle } from "react-icons/io";
import { useNavigate } from 'react-router-dom';
import {deletePatient} from "../components/services/patientServices"
import { toast } from "react-toastify";

const PatientRow = ({patients,loading,loadPatients}) => {
  const [filteredPatients, setFilteredPatients] = useState(patients);
const navigate = useNavigate();

const handleDelete = async (id) =>
{
     const isConfirmed = window.confirm(
        "Are you sure you want to delete this patient?"
    );

    if (!isConfirmed) {
        return;
    }
  try{
  const response =  await deletePatient(id);
    toast.success(response.message);
       loadPatients(); 
  }catch(error)
  {
  toast.error("Failed to update patient!");
  }
 
}

  useEffect(()=>
  {
 
    setFilteredPatients(patients);
  },[patients])
  return (
    <>
    {filteredPatients.length >0 ? (
        <>
        
    {filteredPatients.map((patient) => (
      <tr key={patient.id}>
        <td>
         <img
         className="patient-profile-image"
          src={patient.image}
          alt="profile"
            />

        </td>
        <td>{patient.name}</td>
        <td>{patient.age}</td>
        <td>{patient.gender}</td>
        <td>{patient.phone}</td>
        <td >{patient.status == "Active" ? <span><FaRegCheckCircle style={{color:'green'}}  />{patient.status}</span>:<span><IoMdCloseCircle style={{color:'red'}}/> {patient.status}</span> }</td>
        <td><div className='patient-action-icons'>
            <IoEyeSharp style={{color:'#666',fontSize:'20px'}} onClick={()=>navigate(`/patient/details/${patient.id}`)}/>
           <PiNotePencilFill style={{color:'#050df7',fontSize:'20px'}} onClick={()=>navigate(`/patient/add/${patient.id}`)}/>
            <BsTrashFill style={{color:'#f40a0a',fontSize:'20px'}} onClick={()=>handleDelete(patient.id)}/>
            </div></td>
   
      </tr>
    ))}
    </>
):(
  <>
  {filteredPatients.length < 1 && !loading ? (
    <div>
      <h2 className="welcome_text">No Data Found</h2>
    </div>
  ) : (
    <div>
    <h2 className="welcome_text">Loading Patients...</h2>
    </div>
  )}
</>
)
}
</>

  )

}

export default PatientRow