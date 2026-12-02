import React, { useState,useEffect } from 'react'
import { useParams } from "react-router-dom";
import { getPatientById } from '../components/services/patientServices';
import { Link } from 'react-router-dom';

import PatientProfileCard from "../pages/components/PatientProfileCard";
import PatientBasicInfo from "../pages/components/PatientBasicInfo";
import "../pages/components/PatientDetails.css"

const PatientDetail = () => {
  const [patient,setPatient] = useState(null);
  const {id} = useParams();
  useEffect(()=>
{

    const fetchPatient = async () => {

        if (!id) return;

        try {

            const patientData = await getPatientById(id);
console.log(patientData);
     setPatient(patientData);

        } catch (error) {
            console.log(error);
        }

    };

    fetchPatient();
},[])
  
  
  return (
  <div className="breadcrumb">
   <div className="navigate-patient">
    <Link to="/patients-legacy" className="breadcrumb-link">
        Patient
    </Link>

    <span className="breadcrumb-separator">&gt;</span>

    <span className="breadcrumb-current">
        Patient Detail
    </span>
</div>
  {!patient ? (<>Loading...</>):(

      <div className="patient-detail-container">

            <PatientProfileCard patient={patient} />

            <PatientBasicInfo patient={patient} />

        </div>
)}
  </div>

  )
}

export default PatientDetail
