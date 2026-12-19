import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { clearData } from "../../services/AuthServices";
import { toast } from "react-toastify";

function AdminHeader() {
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
              <Link to="/admin" className="logo"><h1>EduSphere</h1></Link>
              <ul className={open ? "nav show-nav" : "nav"} onClick={() => setOpen(false)}>
                <li><Link to="/admin">Dashboard</Link></li>
                <li className="dropdown">
                  <a onClick={(e) => e.preventDefault()}>Event</a>
                  <ul className="dropdown-menu">
                    <li><Link to="/admin/addEvent">Add Event</Link></li>
                    <li><Link to="/admin/manageEvent">Manage Event</Link></li>
                  </ul>
                </li>
                <li className="dropdown">
                  <a onClick={(e) => e.preventDefault()}>Competition</a>
                  <ul className="dropdown-menu">
                    <li><Link to="/admin/addCompetition">Add Competition</Link></li>
                    <li><Link to="/admin/manageCompetition">Manage Competition</Link></li>
                    <li><Link to="/admin/manageReg">Registrations</Link></li>
                  </ul>
                </li>
                <li className="dropdown">
                  <a onClick={(e) => e.preventDefault()}>Resource</a>
                  <ul className="dropdown-menu">
                    <li><Link to="/admin/addResource">Add Resource</Link></li>
                    <li><Link to="/admin/manageResource">Manage Resource</Link></li>
                    <li><Link to="/admin/manageResBooking">Resource Requests</Link></li>
                  </ul>
                </li>
                <li className="dropdown">
                  <a onClick={(e) => e.preventDefault()}>User</a>
                  <ul className="dropdown-menu">
                    <li><Link to="/admin/manageUser">Manage User</Link></li>
                    <li><Link to="/admin/addFaculty">Add Faculty</Link></li>
                  </ul>
                </li>
                <li className="dropdown">
                  <a onClick={(e) => e.preventDefault()}>Notice</a>
                  <ul className="dropdown-menu">
                    <li><Link to="/admin/addNotice">Add Notice</Link></li>
                    <li><Link to="/admin/manageNotice">Manage Notice</Link></li>
                  </ul>
                </li>
                <li><Link to="/admin/manageComp">Complaint</Link></li>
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
export default AdminHeader;
