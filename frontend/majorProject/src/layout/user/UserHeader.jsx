import { Link } from "react-router-dom";
import { getIsLogin, clearData } from "../../services/AuthServices";
import { toast } from "react-toastify";


function UserHeader() {
  const logout = () => {

    clearData();
    toast.success("Logout Successfully");
    nav("/login")
  }
  let isLogin = getIsLogin();
  return (

    <>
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
                <ul className="nav">
                  <li className="scroll-to-section">
                    <Link to="/" className="active">
                      Home
                    </Link>
                  </li>
                  <li className="scroll-to-section">
                    <Link to="/service">Services</Link>
                  </li>
                  <li className="scroll-to-section">
                    <Link to="/courses">Courses</Link>
                  </li>
                  <li className="scroll-to-section">
                    <Link to="/team">Team</Link>
                  </li>
                  <li className="scroll-to-section">
                    <Link to="/event">Events</Link>
                  </li>
                  <li className="scroll-to-section">
                    <Link to="/contact">Contact</Link>
                  </li>
                  {!isLogin && (
                    <li><Link to="/register" className="orange-button">Register</Link></li>
                  )}


                  {isLogin ? (
                    <li><button onClick={logout} className="orange-button">Logout</button></li>
                  ) : (
                    <>
                      <li><Link to="/login" className="orange-button">Login</Link></li>
                      {/* <li><Link to="/register" className="btn btn-getstarted">Register</Link></li> */}
                    </>
                  )}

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
export default UserHeader;