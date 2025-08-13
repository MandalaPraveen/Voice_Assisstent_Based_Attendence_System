import React, { useState } from "react";

const AuthForm = () => {
    const [formData, setFormData] = useState({ username: "", email: "", password: "" });
    const [isLogin, setIsLogin] = useState(true);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const url = isLogin ? "/api/auth/login/" : "/api/auth/register/";
        const response = await fetch(url, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(formData),
        });

        const data = await response.json();
        console.log(data);
        if (isLogin && response.ok) {
            localStorage.setItem("token", data.access);
            alert("Login Successful!");
        } else if (!isLogin && response.ok) {
            alert("Registration Successful! Please log in.");
        } else {
            alert("Error: " + JSON.stringify(data));
        }
    };

    return (
        <div className="auth-container">
            <h2>{isLogin ? "Login" : "Register"}</h2>
            <form onSubmit={handleSubmit}>
                <input type="text" name="username" placeholder="Username" onChange={handleChange} required />
                {!isLogin && <input type="email" name="email" placeholder="Email" onChange={handleChange} required />}
                <input type="password" name="password" placeholder="Password" onChange={handleChange} required />
                <button type="submit">{isLogin ? "Login" : "Register"}</button>
            </form>
            <p onClick={() => setIsLogin(!isLogin)}>
                {isLogin ? "Don't have an account? Register" : "Already have an account? Login"}
            </p>
        </div>
    );
};

export default AuthForm;
