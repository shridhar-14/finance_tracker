import { useState } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [name,setName]=useState("");
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");
  const navigate=useNavigate();

  const register=async()=>{
    await API.post("/auth/register",{name,email,password});
    navigate("/");
  };

  return(
    <div className="container mt-5 col-md-4">
      <div className="card p-4 shadow">
        <h3>Register</h3>
        <input className="form-control my-2" onChange={(e)=>setName(e.target.value)} placeholder="Name"/>
        <input className="form-control my-2" onChange={(e)=>setEmail(e.target.value)} placeholder="Email"/>
        <input type="password" className="form-control my-2" onChange={(e)=>setPassword(e.target.value)} placeholder="Password"/>
        <button className="btn btn-success w-100" onClick={register}>Register</button>
      </div>
    </div>
  );
}