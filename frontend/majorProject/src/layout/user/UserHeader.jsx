import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getIsLogin, clearData } from "../../services/AuthServices";
import { toast } from "react-toastify";

function UserHeader() {
  const nav = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const logout = () => {
    clearData();
    setMenuOpen(false);
    toast.success("Logout Successfully");
    nav("/login");
  };

  let isLogin = getIsLogin();

  const authBtnStyle = {
    backgroundColor: "#fff",
    color: "#7a6ad8",
    border: "none",
    borderRadius: "20px",
    padding: "0 18px",
    height: "36px",
    lineHeight: "36px",
    fontWeight: 600,
    fontSize: "14px",
    cursor: "pointer",
    display: "inline-block",
    textDecoration: "none",
    marginTop: "2px",
  };

  const registerBtnStyle = {
    ...authBtnStyle,
    backgroundColor: "rgba(255,255,255,0.22)",
    color: "#fff",
  };

  return (
    <>
      <style>{`
        .main-nav .nav li.auth-nav-item {
          display: flex;
          align-items: flex-start;
          padding-top: 2px;
        }
        @media (max-width: 767px) {
          .header-area .main-nav .nav.mobile-nav-open {
            display: block !important;
          }
          .header-area .main-nav .nav.mobile-nav-open li {
            height: auto !important;
            line-height: 44px !important;
            padding: 4px 15px !important;
          }
          .header-area .main-nav .nav.mobile-nav-open li a {
            color: #1e1e1e !important;
          }
          .header-area .main-nav .nav.mobile-nav-open li.auth-nav-item {
            padding: 10px 15px !important;
            display: block;
          }
        }
      `}</style>

      <header className="header-area header-sticky background-header">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <nav className="main-nav">
                <Link to="/" className="logo" onClick={() => setMenuOpen(false)}>
                  <h1>EduSphere</h1>
                </Link>

                <ul className={menuOpen ? "nav mobile-nav-open" : "nav"}>
                  <li className="scroll-to-section">
                    <Link to="/" className="active" onClick={() => setMenuOpen(false)}>
                      Home
                    </Link>
                  </li>
                  <li className="scroll-to-section">
                    <Link to="/service" onClick={() => setMenuOpen(false)}>
                      Services
                    </Link>
                  </li>
                  <li className="scroll-to-section">
                    <Link to="/courses" onClick={() => setMenuOpen(false)}>
                      Courses
                    </Link>
                  </li>
                  <li className="scroll-to-section">
                    <Link to="/team" onClick={() => setMenuOpen(false)}>
                      Team
                    </Link>
                  </li>
                  <li className="scroll-to-section">
                    <Link to="/event" onClick={() => setMenuOpen(false)}>
                      Events
                    </Link>
                  </li>
                  <li className="scroll-to-section">
                    <Link to="/contact" onClick={() => setMenuOpen(false)}>
                      Contact
                    </Link>
                  </li>

                  {!isLogin && (
                    <li className="auth-nav-item">
                      <Link
                        to="/register"
                        style={registerBtnStyle}
                        onClick={() => setMenuOpen(false)}
                      >
                        Register
                      </Link>
                    </li>
                  )}

                  <li className="auth-nav-item">
                    {isLogin ? (
                      <button type="button" onClick={logout} style={authBtnStyle}>
                        Logout
                      </button>
                    ) : (
                      <Link
                        to="/login"
                        style={authBtnStyle}
                        onClick={() => setMenuOpen(false)}
                      >
                        Login
                      </Link>
                    )}
                  </li>
                </ul>

                <button
                  type="button"
                  className={menuOpen ? "menu-trigger active" : "menu-trigger"}
                  onClick={() => setMenuOpen(!menuOpen)}
                  aria-label="Toggle navigation"
                  style={{ background: "transparent", border: "none" }}
                >
                  <span>Menu</span>
                </button>
              </nav>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}

export default UserHeader;
