import { useNavigate } from "react-router-dom";

export default function Navbar(){
  const navigate=useNavigate();
  return(
    <nav className="navbar navbar-dark bg-dark px-3">
      <span className="navbar-brand">Finance Tracker</span>
      <button className="btn btn-danger"
        onClick={()=>{localStorage.removeItem("token"); navigate("/");}}>
        Logout
      </button>
    </nav>
  );
}