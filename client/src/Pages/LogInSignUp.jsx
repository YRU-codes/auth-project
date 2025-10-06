import React, { useContext, useState } from "react";
import "./auth.css";
import { useNavigate } from "react-router-dom";
import AuthCOntext from "../AuthContext";

const AuthPage = () => {
  const [activeTab, setActiveTab] = useState("login");
  const[loginData, setLoginData] = useState({
    email : "",
    password : ""
  });

  const[signUpFormData , setSignUpFormData] = useState({
    name : "",
    email : "",
    password : ""
  });

  const{login} = useContext(AuthCOntext);
    const navigate = useNavigate();

    const handleSubmit = async (e) =>{
        e.preventDefault();
        try {
           const response =  await login(loginData);
           console.log(response);
           if(response.data.user){
             navigate("/dashboard");
           }
        } catch (error) {
            console.log(error);
        }
    }

    const handleSignUpSubmit = async (e) =>{
        e.preventDefault();
        try {
          await signUp(signUpFormData);
        } catch (error) {
          console.log(error);
        }
      }
    

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <div className="auth-tabs">
          <button
            className={activeTab === "login" ? "active" : ""}
            onClick={() => setActiveTab("login")}
          >
            Login
          </button>
          <button
            className={activeTab === "signup" ? "active" : ""}
            onClick={() => setActiveTab("signup")}
          >
            Sign Up
          </button>
        </div>

        <div className="icon-stack">⧉</div>

        {activeTab === "login" && (
          <div className="auth-form">
            <h2>Login</h2>
            <form onSubmit={handleSubmit}>
                <input type="email" value={loginData.email} onChange={e => setLoginData({...loginData, email : e.target.value})} placeholder="Email" required  />
                <input type="password" value={loginData.password} onChange={e => setLoginData({...loginData, password : e.target.value})} placeholder="Password" required  />
                <button className="login-btn" type="submit">Login</button>
            </form>
          </div>
        )}

        {activeTab === "signup" && (
          <div className="auth-form">
            <h2>Sign Up</h2>
            <form onSubmit={handleSignUpSubmit}>    
            <input type="text" value={signUpFormData.name} onChange={e => setSignUpFormData({...signUpFormData, name : e.target.value})} placeholder="Full Name" required />
                <input type="email" value={signUpFormData.email} onChange={e => setSignUpFormData({...signUpFormData, email : e.target.value})} placeholder="Email" required />
                <input type="password" value={signUpFormData.password} onChange={e => setSignUpFormData({...signUpFormData, password : e.target.value})} placeholder="Password" required />
                <button className="login-btn" type="submit">Sign Up</button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default AuthPage;
