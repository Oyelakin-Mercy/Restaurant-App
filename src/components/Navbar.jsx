import { Link } from "react-router-dom";
import { useState } from "react";
import logo from "../assets/images/logo.png";
import "./Navbar.css";

function Navbar() {
    const [open, setOpen] = useState(false);
    return (
        <nav className="navbar">
        <div style={{display: "flex", alignItems: "center"}}>
        <Link to="/">
        <img src={logo} alt="" className="logo" style={{width: "90px", height: "70px"}} />
        </Link>
          <ul className={`mobile-menu ${open ? "open" : "close"}`}>
            <li><Link to="/" className="nav-links" style={{textDecoration: "none", color: "#2E3038"}}>ON THE MENU</Link></li>
            <li><Link to="/about" className="nav-links" style={{textDecoration: "none", color: "#2E3038"}}>PRICING</Link></li>
            <li><Link to="/pricing" className="nav-links" style={{textDecoration: "none", color: "#2E3038"}}>WINE</Link></li>
            <li><Link to="/pricing" className="nav-links" style={{textDecoration: "none", color: "#2E3038"}}> GIFTS</Link></li>
            <li><Link to="/pricing" className="nav-links" style={{textDecoration: "none", color: "#2E3038"}}>MARKET</Link></li>
          </ul>
          <button className="menu-icon" onClick={() => setOpen(!open)}>
                ☰
          </button>
        </div>
        <div className="login-btn signup-btn">
            <Link to="/log-in" style={{textDecoration: "none", color: "#2E3038"}} className="login nav-links">LOG IN</Link>
            <Link to="/sign-up" style={{textDecoration: "none"}}className="signup nav-links">SIGN UP</Link>
        </div>
       
        </nav>
    )
}

export default Navbar;
