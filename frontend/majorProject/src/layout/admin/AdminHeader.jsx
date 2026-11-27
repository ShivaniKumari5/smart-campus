import { Link,useNavigate } from "react-router-dom";
import { clearData } from "../../services/AuthServices";
import { toast } from "react-toastify";

function AdminHeader() {
  let nav = useNavigate()
  const logout = () => {

    clearData();
    toast.success("Logout Successfully");
    nav("/login")
  }
  return (
    <>


      <style>{`
/* Dropdown Parent */
.main-nav .nav li.dropdown {
  position: relative;
}

/* Dropdown Menu */
.main-nav .nav li.dropdown .dropdown-menu {
  display: none;
  position: absolute;
  top: 100%;
  left: 0;
  min-width: 190px;
  width: max-content;
  height: auto;
  background-color: #fff;
  padding: 8px 0;
  margin: 0;
  list-style: none;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  z-index: 9999;
}

/* Show Dropdown on Hover */
.main-nav .nav li.dropdown:hover .dropdown-menu {
  display: block;
}

/* Dropdown List Items */
.main-nav .nav li.dropdown .dropdown-menu li {
  display: block;
  width: 100%;
  height: auto;
  margin: 0;
  padding: 0;
}

/* Dropdown Links */
.main-nav .nav li.dropdown .dropdown-menu li a {
  display: block;
  width: 100%;
  padding: 10px 15px;
  color: #333;
  font-size: 14px;
  line-height: 22px;
  text-decoration: none;
  white-space: nowrap;
}

/* Hover Effect */
.main-nav .nav li.dropdown .dropdown-menu li a:hover {
  background-color: #f1efff;
  color: #7266d5;
}

`}</style>

      {/* ***** Header Area Start ***** */}
      <header className="header-area header-sticky background-header">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <nav className="main-nav">
                {/* ***** Logo Start ***** */}
                <Link to="index.html" className="logo">
                  <h1>EduSphere</h1>
                </Link>
                {/* ***** Logo End ***** */}
                {/* ***** Serach Start ***** */}

                {/* ***** Serach Start ***** */}
                {/* ***** Menu Start ***** */}
                {/* <ul className="nav">
                  <li className="scroll-to-section">
                    <Link to="/complaints" className="active">
                      complaint
                    </Link>
                  </li>
                  <li className="scroll-to-section">
                    <Link to="/events">event</Link>
                  </li>
                  <li className="scroll-to-section">
                    <Link to="/notices">notice</Link>

                    <ul className="dropdown-menu">
                      <li>
                        <Link to="/admin/addNotice">Add Notice</Link>
                      </li>
                      <li>
                        <Link to="/admin/manageNotice">Manage Notice</Link>
                      </li>
                      <li>
                        <Link to="/admin/updateNotice">Update Notice</Link>
                      </li>
                    </ul>
                  </li>
                  <li className="scroll-to-section">
                    <Link to="/resources">resource</Link>

                    <ul className="dropdown-menu">
                      <li>
                        <Link to="/admin/addResource">Add Resources</Link>
                      </li>
                      <li>
                        <Link to="/admin/manageResource">Manage Resources</Link>
                      </li>
                      <li>
                        <Link to="/admin/updateResource">Update Resources</Link>
                      </li>
                    </ul>
                  </li>
                </ul> */}
                <ul className="nav">
                  {/* Complaint Dropdown */}
                  <li className="scroll-to-section dropdown">
                    <Link to="/complaints">Complaint</Link>

                    <ul className="dropdown-menu">

                      <li>
                        <Link to="/admin/manageComp">Manage Complaint</Link>
                      </li>

                    </ul>
                  </li>


                  <li className="scroll-to-section dropdown">
                    <Link to="/event">Event</Link>

                    <ul className="dropdown-menu">
                      <li>
                        <Link to="/admin/addEvent">Add Event</Link>
                      </li>
                      <li>
                        <Link to="/admin/manageEvent">Manage Event</Link>
                      </li>
                      <li>
                        <Link to="/admin/manageEvent">Update Event</Link>
                      </li>
                    </ul>
                  </li>


                  {/* Event Dropdown */}
                  {/* <li className="scroll-to-section dropdown">
    <Link to="/events">Event</Link>

    <ul className="dropdown-menu">
      <li>
        <Link to="/admin/addEvent">Add Event</Link>
      </li>
      <li>
        <Link to="/admin/manageEvent">Manage Event</Link>
      </li>
      <li>
        <Link  to="/admin/manageEvent">Update Event</Link>
      </li>
    </ul>
  </li> */}

                  {/* Notice Dropdown */}
                  <li className="scroll-to-section dropdown">
                    <Link to="/notices">Notice</Link>

                    <ul className="dropdown-menu">
                      <li>
                        <Link to="/admin/addNotice">Add Notice</Link>
                      </li>
                      <li>
                        <Link to="/admin/manageNotice">Manage Notice</Link>
                      </li>
                      <li>
                        <Link to="/admin/updateNotice">Update Notice</Link>
                      </li>
                    </ul>
                  </li>

                  {/* Resource Dropdown */}
                  <li className="scroll-to-section dropdown">
                    <Link to="/resources">Resource</Link>

                    <ul className="dropdown-menu">
                      <li>
                        <Link to="/admin/addResource">Add Resources</Link>
                      </li>
                      <li>
                        <Link to="/admin/manageResource">Manage Resources</Link>
                      </li>
                      <li>
                        <Link to="/admin/updateResource">Update Resources</Link>
                      </li>
                    </ul>
                  </li>



                  {/* Resource Booking Dropdown */}
                  <li className="scroll-to-section dropdown">
                    <Link to="/resources">Resource Booking</Link>

                    <ul className="dropdown-menu">

                      <li>
                        <Link to="/admin/manageResBooking">Manage Resources</Link>
                      </li>

                    </ul>
                  </li>


                  {/* user Dropdown */}
                  <li className="scroll-to-section dropdown">
                    <Link to="/resources">User</Link>

                    <ul className="dropdown-menu">

                      <li>
                        <Link to="/admin/manageUser">Manage User</Link>
                      </li>
                      <li>
                        <Link to="/admin/addFaculty">Add Faculty</Link>
                      </li>

                    </ul>
                  </li>


                  {/* competition Dropdown */}
                  <li className="scroll-to-section dropdown">
                    <Link to="/competition">Competition</Link>

                    <ul className="dropdown-menu">

                      <li>
                        <Link to="/admin/manageCompetition">Manage Competition</Link>
                      </li>


                    </ul>
                  </li>
                  <li>
                    <button onClick={logout} className="btn btn-getstarted">Logout</button>
                  </li>
                </ul>


                <Link className="menu-trigger">
                  <span>Menu</span>
                </Link>
                {/* ***** Menu End ***** */}
              </nav>
            </div>
          </div>
        </div>
      </header>
    </>


  )
}
export default AdminHeader;