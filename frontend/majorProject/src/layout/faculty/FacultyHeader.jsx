import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { clearData } from "../../services/AuthServices";
import { toast } from "react-toastify";

function FacultyHeader() {
  const nav = useNavigate();
  const [open, setOpen] = useState(false);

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
              <Link to="/faculty" className="logo"><h1>EduSphere</h1></Link>
              <ul className={open ? "nav show-nav" : "nav"} onClick={() => setOpen(false)}>
                <li><Link to="/faculty">Dashboard</Link></li>
                <li className="dropdown">
                  <a onClick={(e) => e.preventDefault()}>Competition</a>
                  <ul className="dropdown-menu">
                    <li><Link to="/faculty/viewCompetition">My Competitions</Link></li>
                    <li><Link to="/faculty/viewevent">Events</Link></li>
                  </ul>
                </li>
                <li className="dropdown">
                  <a onClick={(e) => e.preventDefault()}>Resource</a>
                  <ul className="dropdown-menu">
                    <li><Link to="/faculty/requestResource">Request Resource</Link></li>
                    <li><Link to="/faculty/myRequests">My Requests</Link></li>
                  </ul>
                </li>
                <li className="dropdown">
                  <a onClick={(e) => e.preventDefault()}>Notice</a>
                  <ul className="dropdown-menu">
                    <li><Link to="/faculty/notices">View Notices</Link></li>
                    <li><Link to="/faculty/addNotice">Add Notice</Link></li>
                  </ul>
                </li>
                <li><Link to="/faculty/complaints">Complaints</Link></li>
                <li><Link to="/faculty/profile">Profile</Link></li>
                <li><button onClick={logout} className="logout-btn">Logout</button></li>
              </ul>
              <a className="menu-trigger" onClick={() => setOpen(!open)}><span>Menu</span></a>
            </nav>
          </div>
        </div>
      </div>
    </header>
  )
}
export default FacultyHeader;
