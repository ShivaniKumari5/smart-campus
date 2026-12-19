import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { getIsLogin, getRole, clearData } from "../../services/AuthServices";
import { toast } from "react-toastify";

function UserHeader() {
  const nav = useNavigate();
  const [open, setOpen] = useState(false);
  const isLogin = getIsLogin();

  const logout = () => {
    clearData();
    toast.success("Logout Successfully");
    nav("/login");
  }

  return (
    <header className="header-area header-sticky background-header">
      <div className="container">
        <div className="row">
          <div className="col-12">
            <nav className="main-nav">
              <Link to="/" className="logo"><h1>EduSphere</h1></Link>
              <ul className={open ? "nav show-nav" : "nav"} onClick={() => setOpen(false)}>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/event">Events</Link></li>
                <li><Link to="/service">Services</Link></li>
                {isLogin && getRole() === "student" && (
                  <>
                    <li><Link to="/myregistrations">My Registrations</Link></li>
                    <li><Link to="/notice">Notices</Link></li>
                    <li><Link to="/complaint">Complaint</Link></li>
                    <li><Link to="/profile">Profile</Link></li>
                  </>
                )}
                {isLogin ? (
                  <li><button onClick={logout} className="logout-btn">Logout</button></li>
                ) : (
                  <>
                    <li><Link to="/login">Login</Link></li>
                    <li><Link to="/register" className="orange-button">Register</Link></li>
                  </>
                )}
              </ul>
              <a className="menu-trigger" onClick={() => setOpen(!open)}><span>Menu</span></a>
            </nav>
          </div>
        </div>
      </div>
    </header>
  )
}
export default UserHeader;
