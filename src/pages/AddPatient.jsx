import React, { useEffect, useState } from "react";
import {useNavigate} from "react-router-dom";
import "../components/css/patientForm.css";
import { addPatient,getPatientData,getPatientById,updatePatient } from "../components/services/patientServices";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";
const AddPatient = () => {
    const navigate = useNavigate();

const {id} = useParams();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    dob: "",
    gender: "",
    phone: "",
    email: "",
    bloodGroup: "",
    address: "",
    status: "Active",
  });

  const [errors, setErrors] = useState({});

  // ---------------- Validation ----------------

  const validateField = (name, value) => {
    let error = "";

    switch (name) {
      case "firstName":
        if (!value.trim()) error = "First Name is required";
        break;

      case "lastName":
        if (!value.trim()) error = "Last Name is required";
        break;

      case "dob":
        if (!value) error = "Date of Birth is required";
        break;

      case "gender":
        if (!value) error = "Gender is required";
        break;

      case "phone":
        if (!value.trim()) {
          error = "Phone Number is required";
        } else if (!/^[6-9]\d{9}$/.test(value)) {
          error = "Enter a valid 10 digit phone number";
        }
        break;

      case "email":
        if (!value.trim()) {
          error = "Email is required";
        } else if (
          !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(value)
        ) {
          error = "Enter a valid Email";
        }
        break;

      case "bloodGroup":
        if (!value) error = "Blood Group is required";
        break;

      case "address":
        if (!value.trim()) error = "Address is required";
        break;

      default:
        break;
    }

    setErrors((prev) => ({
      ...prev,
      [name]: error,
    }));

    return error;
  };

  // ---------------- Handle Change ----------------

  const handleChange = (e) => {
    const { name, value } = e.target;

    let updatedValue = value;

    if (name === "phone") {
      updatedValue = value.replace(/\D/g, "").slice(0, 10);
    }

    setFormData((prev) => ({
      ...prev,
      [name]: updatedValue,
    }));

    validateField(name, updatedValue);
  };

  // ---------------- Validate Form ----------------

  const validateForm = () => {
    let newErrors = {};

    Object.keys(formData).forEach((key) => {
      const error = validateField(key, formData[key]);
      if (error) newErrors[key] = error;
    });

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // ---------------- Submit ----------------

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

if(id)
{
 
   try {

        const response = await updatePatient(formData,id);

         toast.success(response.message);

        handleReset();
    
        navigate("/patients-legacy");

    } catch (error) {

   toast.error("Failed to update patient!");

    }
}else{


      try {

        const response = await addPatient(formData);

      toast.success(response.message);

        handleReset();
    
        navigate("/patients-legacy");

    } catch (error) {
 toast.error("Failed to update patient!");

    }
  }
  
  };

// -------------------Cancel ---------------
const handleCancel = () =>
{
    navigate("/patients-legacy");
}


  // ---------------- Reset ----------------

  const handleReset = () => {
    setFormData({
      firstName: "",
      lastName: "",
      dob: "",
      gender: "",
      phone: "",
      email: "",
      bloodGroup: "",
      address: "",
      status: "Active",
    });

    setErrors({});
   
  };


useEffect(() => {

    const fetchPatient = async () => {

        if (!id) return;

        try {

            const patientData = await getPatientById(id);

            setFormData({
                firstName: patientData.first_name,
                lastName: patientData.last_name,
                dob: patientData.dob.split("T")[0],
                gender: patientData.gender,
                phone: patientData.phone,
                email: patientData.email,
                bloodGroup: patientData.blood_group,
                address: patientData.address,
                status: patientData.status,
            });

        } catch (error) {
            console.log(error);
        }

    };

    fetchPatient();

}, [id]);

  return (
    <div className="add-patient-container">
      <div className="form-card">

        <h2 className="form-title">Add Patient</h2>

        <form onSubmit={handleSubmit}>

          <div className="patient-form">

            {/* First Name */}

            <div className="form-group">
              <label>
                First Name <span className="required">*</span>
              </label>

              <input
                type="text"
                name="firstName"
                placeholder="Enter First Name"
                value={formData.firstName}
                onChange={handleChange}
                className={errors.firstName ? "input-error " : ""}
              />

              {errors.firstName && (
                <span className="error-text">{errors.firstName}</span>
              )}
            </div>

            {/* Last Name */}

            <div className="form-group">
              <label>
                Last Name <span className="required">*</span>
              </label>

              <input
                type="text"
                name="lastName"
                placeholder="Enter Last Name"
                value={formData.lastName}
                onChange={handleChange}
                className={errors.lastName ? "input-error " : ""}
              />

              {errors.lastName && (
                <span className="error-text">{errors.lastName}</span>
              )}
            </div>

            {/* DOB */}

            <div className="form-group">
              <label>
                Date of Birth <span className="required">*</span>
              </label>

              <input
                type="date"
                name="dob"
                value={formData.dob}
                onChange={handleChange}
                className={errors.dob ? "input-error " : ""}
              />

              {errors.dob && (
                <span className="error-text">{errors.dob}</span>
              )}
            </div>

            {/* Phone */}

            <div className="form-group">
              <label>
                Phone Number <span className="required">*</span>
              </label>

              <input
                type="text"
                name="phone"
                placeholder="Enter Phone Number"
                maxLength={10}
                value={formData.phone}
                onChange={handleChange}
                className={errors.phone ? "input-error " : ""}
              />

              {errors.phone && (
                <span className="error-text">{errors.phone}</span>
              )}
            </div>

            {/* Email */}

            <div className="form-group">
              <label>
                Email <span className="required">*</span>
              </label>

              <input
                type="email"
                name="email"
                placeholder="Enter Email"
                value={formData.email}
                onChange={handleChange}
                className={errors.email ? "input-error " : ""}
              />

              {errors.email && (
                <span className="error-text">{errors.email}</span>
              )}
            </div>

            {/* Blood Group */}

            <div className="form-group">
              <label>
                Blood Group <span className="required">*</span>
              </label>

              <select
                name="bloodGroup"
                value={formData.bloodGroup}
                onChange={handleChange}
                className={errors.bloodGroup ? "input-error " : ""}
              >
                <option value="">Select Blood Group</option>
                <option>A+</option>
                <option>A-</option>
                <option>B+</option>
                <option>B-</option>
                <option>AB+</option>
                <option>AB-</option>
                <option>O+</option>
                <option>O-</option>
              </select>

              {errors.bloodGroup && (
                <span className="error-text">{errors.bloodGroup}</span>
              )}
            </div>

            {/* Gender */}

            <div className="form-group">
              <label>
                Gender <span className="required">*</span>
              </label>

              <div className="gender-group">

                <label>
                  <input
                    type="radio"
                    name="gender"
                    value="Male"
                    checked={formData.gender === "Male"}
                    onChange={handleChange}
                  />
                  Male
                </label>

                <label>
                  <input
                    type="radio"
                    name="gender"
                    value="Female"
                    checked={formData.gender === "Female"}
                    onChange={handleChange}
                  />
                  Female
                </label>

                <label>
                  <input
                    type="radio"
                    name="gender"
                    value="Other"
                    checked={formData.gender === "Other"}
                    onChange={handleChange}
                  />
                  Other
                </label>

              </div>

              {errors.gender && (
                <span className="error-text">{errors.gender}</span>
              )}
            </div>

            {/* Status */}

            <div className="form-group">
              <label>Status</label>

              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
              >
                <option>Active</option>
                <option>Inactive</option>
              </select>
            </div>

            {/* Address */}

            <div className="form-group full-width">
              <label>
                Address <span className="required">*</span>
              </label>

              <textarea
                rows="4"
                name="address"
                placeholder="Enter Address"
                value={formData.address}
                onChange={handleChange}
                className={errors.address ? "input-error " : ""}
              />

              {errors.address && (
                <span className="error-text">{errors.address}</span>
              )}
            </div>

          </div>

          <div className="button-group">

            <button
              type="submit"
              className="save-btn"
            >
            {id ? "Update" :"Save Patient"}
            </button>
{!id &&             <button
              type="button"
              className="reset-btn"
              onClick={handleReset}
            >
              Reset
            </button>
}
                  <button
              type="button"
              className="cancel-btn"
              onClick={handleCancel}
            >
              Cancel
            </button>

          </div>

        </form>

      </div>
    </div>
  );
};

export default AddPatient;
