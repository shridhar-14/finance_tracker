import { useState } from "react";
import API from "../api";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const login = async () => {
    const { data } = await API.post("/auth/login", { email, password });
    localStorage.setItem("token", data.token);
    navigate("/dashboard");
  };

  return (
    <div className="container mt-5 col-md-4">
      <div className="card p-4 shadow">
        <h3>Login</h3>
        <input className="form-control my-2" onChange={(e)=>setEmail(e.target.value)} placeholder="Email"/>
        <input type="password" className="form-control my-2" onChange={(e)=>setPassword(e.target.value)} placeholder="Password"/>
        <button className="btn btn-primary w-100" onClick={login}>Login</button>
        <p className="mt-3">No account? <Link to="/register">Register</Link></p>
      </div>
    </div>
  );
}