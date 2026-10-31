import { Link } from "react-router-dom";

function AdminHeader(){
    return(
        

        <>
  {/* ***** Header Area Start ***** */}
  <header className="header-area header-sticky background-header">
    <div className="container">
      <div className="row">
        <div className="col-12">
          <nav className="main-nav">
            {/* ***** Logo Start ***** */}
            <Link to="index.html" className="logo">
              <h1>Scholar</h1>
            </Link>
            {/* ***** Logo End ***** */}
            {/* ***** Serach Start ***** */}
            <div className="search-input">
              <form id="search" action="#">
                <input
                  type="text"
                  placeholder="Type Something"
                  id="searchText"
                  name="searchKeyword"
                //   onkeypress="handle"
                />
                <i className="fa fa-search" />
              </form>
            </div>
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