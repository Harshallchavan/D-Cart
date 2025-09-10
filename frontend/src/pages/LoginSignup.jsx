




import React, { useState } from 'react';
import './CSS/LoginSignup.css';
import axios from "axios";
import { useNavigate } from 'react-router-dom';

const LoginSignup = () => {
    const navigate = useNavigate();
    const [isLogin, setIsLogin] = useState(true); // Toggle between Login and Signup
    const [signupData, setSignupData] = useState({ name: "", email: "", password: "" });
    const [loginData, setLoginData] = useState({ email: "", password: "" });
    const [message, setMessage] = useState("");

    const handleSignup = async (e) => {
        e.preventDefault();
        try {
            await axios.post("http://localhost:5000/signup", signupData);
            setMessage("Signup successful!");
            setSignupData({ name: "", email: "", password: "" }); // Clear form
            setIsLogin(true); // Switch to login after successful signup
        } catch (error) {
            setMessage(error.response?.data?.message || "Signup failed");
        }
    };

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post("http://localhost:5000/login", loginData);
            localStorage.setItem("token", res.data.token);
            setMessage("Login successful!");
            setLoginData({ email: "", password: "" }); // Clear form

            // Redirect after successful login
            navigate('/');
        } catch (error) {
            setMessage(error.response?.data?.message || "Login failed");
        }
    };

    return (
        <div className="container">
            <div className="form-container">
                <h2>{isLogin ? "Login" : "Signup"}</h2>

                {isLogin ? (
                    <form onSubmit={handleLogin} className="login-form">
                        <input 
                            type="email" 
                            placeholder="Email" 
                            value={loginData.email} 
                            onChange={(e) => setLoginData({ ...loginData, email: e.target.value })} 
                            required 
                        />
                        <input 
                            type="password" 
                            placeholder="Password" 
                            value={loginData.password} 
                            onChange={(e) => setLoginData({ ...loginData, password: e.target.value })} 
                            required 
                        />
                        <button type="submit"  className='btn-l'>LogIn</button>
                    </form>
                ) : (
                    <form onSubmit={handleSignup} className="signup-form">
                        <input 
                            type="text" 
                            placeholder="Name" 
                            value={signupData.name} 
                            onChange={(e) => setSignupData({ ...signupData, name: e.target.value })}
                            required 
                        />
                        <input 
                            type="email" 
                            placeholder="Email" 
                            value={signupData.email} 
                            onChange={(e) => setSignupData({ ...signupData, email: e.target.value })} 
                            required 
                        />
                        <input 
                            type="password" 
                            placeholder="Password" 
                            value={signupData.password} 
                            onChange={(e) => setSignupData({ ...signupData, password: e.target.value })} 
                            required 
                        />
                        <button   type="submit"  className='btn-l'>SignUp</button>
                    </form>
                )}

                <p className="toggle-text">
                    {isLogin ? "Don't have an account?" : "Already have an account?"}  
                    <button onClick={() => setIsLogin(!isLogin)} className="toggle-btn">
                        {isLogin ? "Signup" : "Login"}
                    </button>
                </p>

                {message && <p className="message">{message}</p>}
            </div>
        </div>
    );
};

export default LoginSignup;
