import React from "react";

const PatientBasicInfo = ({ patient }) => {

    return (

       <div className="basic-info-card">

    <div className="basic-info-title">
        Basic Information
    </div>

    <table className="info-table">

        <tbody>

            <tr>
                <td className="info-label">First Name</td>
                <td className="info-value">{patient.first_name}</td>
            </tr>

            <tr>
                <td className="info-label">Last Name</td>
                <td className="info-value">{patient.last_name}</td>
            </tr>

            <tr>
                <td className="info-label">Date of Birth</td>
                <td className="info-value">{patient.formattedDob.split("T")[0]}</td>
            </tr>

            <tr>
                <td className="info-label">Gender</td>
                <td className="info-value">{patient.gender}</td>
            </tr>

            <tr>
                <td className="info-label">Phone</td>
                <td className="info-value">{patient.phone}</td>
            </tr>

            <tr>
                <td className="info-label">Email</td>
                <td className="info-value">{patient.email}</td>
            </tr>

            <tr>
                <td className="info-label">Blood Group</td>
                <td className="info-value">{patient.blood_group}</td>
            </tr>

            <tr>
                <td className="info-label">Address</td>
                <td className="info-value">{patient.address}</td>
            </tr>

        </tbody>

    </table>

</div>

    );

};

export default PatientBasicInfo;