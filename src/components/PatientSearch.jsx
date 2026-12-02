import React, { useState, useEffect } from "react";
import "./css/Patient.css";

const PatientSearch = ({ nameSearch }) => {

    const [search, setSearch] = useState("");

    useEffect(() => {

        const timer = setTimeout(() => {
            nameSearch(search);
        }, 500); // Wait 500ms

        return () => clearTimeout(timer);

    }, [search]);

    return (
        <div className="search_patient">
            <span>Search:</span>

            <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search Patient"
                className="search_patient_input"
            />
        </div>
    );
};

export default PatientSearch;