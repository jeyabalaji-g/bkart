import React,{useState,useEffect,useCallback} from 'react';
import { useNavigate } from "react-router-dom";
import {getPatientData} from '../components/services/patientServices';
import PatintTable from '../components/PatientTable';
import PatientSearch from '../components/PatientSearch';
import './../components/css/Patient.css';
import Pagination from "../pages/components/Pagination/Pagination";
import PatientFilters from '../components/PatientFilters';

// Study-only copy of the former Patients listing; it intentionally uses the existing legacy services and components.
const PatientsLegacy = () => {
  const navigate = useNavigate();
  const [patients,setPatients] = useState([]);
  const [searchName,setSearchName] = useState("");
  const [gender,setGender] = useState('All');
  const [status,setStatus] = useState("All");
  const [sortby,setSortby] = useState("Newest");
  const [loading,setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalRecords, setTotalRecords] = useState(0);
  const limit = 5;
  const getPatients = useCallback(async () => {
    setLoading(true);
    const res = await getPatientData(currentPage, limit, searchName, gender, status, sortby);
    setLoading(false);
    setPatients(res.patients); setTotalPages(res.totalPages); setTotalRecords(res.totalRecords);
  }, [currentPage,searchName,gender,status,sortby]);
  useEffect(() => { getPatients(); }, [getPatients]);
  useEffect(() => { setCurrentPage(1); }, [searchName]);
  return <div><h2 className='welcome_text'>Patients Legacy</h2><div className='patient_search_add'><PatientSearch nameSearch={setSearchName}/><PatientFilters setGender={setGender} setStatus={setStatus} setSortby={setSortby}/><button className='add_patient_btn' onClick={() => navigate("/patient/add")}>Add Patient</button></div><span className='total_patient_count'>Total Patients : {totalRecords}</span><div><Pagination currentPage={currentPage} totalPages={totalPages} totalRecords={totalRecords} limit={limit} onPageChange={setCurrentPage}/><PatintTable loading={loading} patientData={patients} loadPatients={getPatients}/></div></div>;
};
export default PatientsLegacy;
