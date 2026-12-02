import React, { useState, useEffect } from "react";
import "./css/Patient.css";

const PatientFilters = ({ setGender, setStatus, setSortby }) => {

    const [gender, setGenderFilter] = useState("All");
    const [status, setStatusFilter] = useState("All");
    const [sortBy, setSortByFilter] = useState("Newest");

    useEffect(() => {
        setGender(gender);
    }, [gender]);

    useEffect(() => {
        setStatus(status);
    }, [status]);

    useEffect(() => {
        setSortby(sortBy);
    }, [sortBy]);

    return (
        <div className="patient-filters">

    <div className="filter-group">
        <label>Gender :</label>
        <select
            value={gender}
            onChange={(e) => setGenderFilter(e.target.value)}
        >
            <option value="All">All</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
        </select>
    </div>

    <div className="filter-group">
        <label>Status :</label>
        <select
            value={status}
            onChange={(e) => setStatusFilter(e.target.value)}
        >
            <option value="All">All</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
        </select>
    </div>

    <div className="filter-group">
        <label>Sort By :</label>
        <select
            value={sortBy}
            onChange={(e) => setSortByFilter(e.target.value)}
        >
            <option value="Newest">Newest</option>
            <option value="Oldest">Oldest</option>
            <option value="A-Z">Name A-Z</option>
            <option value="Z-A">Name Z-A</option>
        </select>
    </div>

  <button className='reset_filters_btn' onClick={() => {setGender("All");setStatus("All");setSortby("Newest");setGenderFilter("All");setStatusFilter("All");setSortByFilter("Newest");}}>Reset Filters</button>

</div>
    );
};

export default PatientFilters;