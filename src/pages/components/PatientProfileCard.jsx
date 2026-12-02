import React from "react";

const PatientProfileCard = ({ patient }) => {

    return (

      <div className="profile-card">

    <img
        src={patient.image}
        className="profile-image"
        alt="profile"
    />

    <div className="profile-name">
        {patient.first_name} {patient.last_name}
    </div>

    <div className="profile-gender">
        {patient.gender}
    </div>

    <div className="profile-age">
        {patient.age} Years
    </div>

    <hr className="profile-divider"/>

    <div className="profile-item">
        <span className="profile-label">Phone</span>
        <span className="profile-value">{patient.phone}</span>
    </div>

    <div className="profile-item">
        <span className="profile-label">Email</span>
        <span className="profile-value">{patient.email}</span>
    </div>

    <div className="profile-item">
        <span className="profile-label">Blood Group</span>
        <span className="profile-value">{patient.blood_group}</span>
    </div>

    <div className="profile-item">
        <span className="profile-label">Status</span>

        <span
            className={
                patient.status === "Active"
                    ? "status-active"
                    : "status-inactive"
            }
        >
            {patient.status}
        </span>
    </div>

</div>
    );

};

export default PatientProfileCard;