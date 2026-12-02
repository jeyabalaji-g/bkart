import React from 'react'
import PatientRow from './PatientRow';
const PatientTable = ({patientData,loading, loadPatients}) => {
  return (
      <table className="appointment-table">
        <thead>
            <tr>
                <th>Profile</th>
                <th>Name</th>
                <th>Age</th>
                <th>Gender</th>
                 <th>Phone</th>
                 <th>Status</th>
                 <th>Actions</th>
            </tr>
        </thead>

        <tbody>
        <PatientRow patients={patientData}  loading={loading} loadPatients={loadPatients}/>
        </tbody>
        </table>
  )
}

export default PatientTable