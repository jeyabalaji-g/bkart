import React from "react";
import LoginForm from "../components/LoginForm";
import "../components/css/Login.css";

const Login = () => {
    return (
     <div className="login-page">
    <div className="login-left">
        <h1>B-EHR</h1>
        <p>Healthcare Management System</p>

        <img
            src="https://cdn-icons-png.flaticon.com/512/2966/2966483.png"
            alt="Healthcare"
        />
    </div>

    <div className="login-right">
        <LoginForm />
    </div>
</div>
    );
};

export default Login;