import React, { useState } from "react";
import { login } from "../components/services/AuthService";
import { useNavigate } from "react-router-dom";

const LoginForm = () => {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

    const [error, setError] = useState("");

    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        setError("");

        try {

            const response = await login(formData);
 localStorage.setItem("token", response.token);

localStorage.setItem(
    "userId",
    response.user.id
);

localStorage.setItem(
    "username",
    response.user.name
);
            navigate("/dashboard");

        } catch (err) {

            setError(err.response?.data?.message || "Login Failed");

        }

    };

    return (
<div className="login-card">

    <h2>Welcome Back 👋</h2>

    <p className="login-text">
        Please login to continue
    </p>

    <form onSubmit={handleSubmit}>

        <div className="form-group">
            <label>Email</label>

            <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
            />
        </div>

        <div className="form-group">
            <label>Password</label>

            <input
                type="password"
                name="password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
            />
        </div>

        {error && <p className="login-error">{error}</p>}

        <button className="login-btn">
            Login
        </button>

        <div className="forgot-password">
            Forgot Password?
        </div>

    </form>

</div>
    );

};

export default LoginForm;
