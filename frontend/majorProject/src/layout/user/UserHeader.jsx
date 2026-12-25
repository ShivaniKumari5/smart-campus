
// import { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import { getIsLogin, clearData } from "../../services/AuthServices";
// // =======
// // import { Link, useNavigate } from "react-router-dom";
// // import { useState } from "react";
// // import { getIsLogin, getRole, clearData } from "../../services/AuthServices";
// // >>>>>>> eccdcd52ed481c11af1b017722fbf0a2b4d1ca81
// import { toast } from "react-toastify";

// function UserHeader() {
//   const nav = useNavigate();
//   // <<<<<<< HEAD
//   const [menuOpen, setMenuOpen] = useState(false);

//   const [open, setOpen] = useState(false);
//   const isLogin = getIsLogin();


//   const logout = () => {
//     clearData();
//     setMenuOpen(false);
//     toast.success("Logout Successfully");
//     nav("/login");

//   };

//   // let isLogin = getIsLogin();

//   const authBtnStyle = {
//     backgroundColor: "#fff",
//     color: "#7a6ad8",
//     border: "none",
//     borderRadius: "20px",
//     padding: "0 18px",
//     height: "36px",
//     lineHeight: "36px",
//     fontWeight: 600,
//     fontSize: "14px",
//     cursor: "pointer",
//     display: "inline-block",
//     textDecoration: "none",
//     marginTop: "2px",
//   };

//   const registerBtnStyle = {
//     ...authBtnStyle,
//     backgroundColor: "rgba(255,255,255,0.22)",
//     color: "#fff",
//   };

//   return (
//     <>
//       <style>{`
//         .main-nav .nav li.auth-nav-item {
//           display: flex;
//           align-items: flex-start;
//           padding-top: 2px;
//         }
//         @media (max-width: 767px) {
//           .header-area .main-nav .nav.mobile-nav-open {
//             display: block !important;
//           }
//           .header-area .main-nav .nav.mobile-nav-open li {
//             height: auto !important;
//             line-height: 44px !important;
//             padding: 4px 15px !important;
//           }
//           .header-area .main-nav .nav.mobile-nav-open li a {
//             color: #1e1e1e !important;
//           }
//           .header-area .main-nav .nav.mobile-nav-open li.auth-nav-item {
//             padding: 10px 15px !important;
//             display: block;
//           }
//         }
//       `}</style>

//       <header className="header-area header-sticky background-header">
//         <div className="container">
//           <div className="row">
//             <div className="col-12">
//               <nav className="main-nav">
//                 <Link to="/" className="logo" onClick={() => setMenuOpen(false)}>
//                   <h1>EduSphere</h1>
//                 </Link>

//                 <ul className={menuOpen ? "nav mobile-nav-open" : "nav"}>
//                   <li className="scroll-to-section">
//                     <Link to="/" className="active" onClick={() => setMenuOpen(false)}>
//                       Home
//                     </Link>
//                   </li>
//                   <li className="scroll-to-section">
//                     <Link to="/service" onClick={() => setMenuOpen(false)}>
//                       Services
//                     </Link>
//                   </li>
//                   <li className="scroll-to-section">
//                     <Link to="/courses" onClick={() => setMenuOpen(false)}>
//                       Courses
//                     </Link>
//                   </li>
//                   <li className="scroll-to-section">
//                     <Link to="/team" onClick={() => setMenuOpen(false)}>
//                       Team
//                     </Link>
//                   </li>
//                   <li className="scroll-to-section">
//                     <Link to="/event" onClick={() => setMenuOpen(false)}>
//                       Events
//                     </Link>
//                   </li>
//                   <li className="scroll-to-section">
//                     <Link to="/contact" onClick={() => setMenuOpen(false)}>
//                       Contact
//                     </Link>
//                   </li>

//                   {!isLogin && (
//                     <li className="auth-nav-item">
//                       <Link
//                         to="/register"
//                         style={registerBtnStyle}
//                         onClick={() => setMenuOpen(false)}
//                       >
//                         Register
//                       </Link>
//                     </li>
//                   )}

//                   <li className="auth-nav-item">
//                     {isLogin ? (
//                       <button type="button" onClick={logout} style={authBtnStyle}>
//                         Logout
//                       </button>
//                     ) : (
//                       <Link
//                         to="/login"
//                         style={authBtnStyle}
//                         onClick={() => setMenuOpen(false)}
//                       >
//                         Login
//                       </Link>
//                     )}
//                   </li>
//                 </ul>

//                 <button
//                   type="button"
//                   className={menuOpen ? "menu-trigger active" : "menu-trigger"}
//                   onClick={() => setMenuOpen(!menuOpen)}
//                   aria-label="Toggle navigation"
//                   style={{ background: "transparent", border: "none" }}
//                 >
//                   <span>Menu</span>
//                 </button>
//               </nav>
//             </div>
//           </div>
//         </div>
//       </header>
//     </>
//   );
// }


// //}

// return (
//   <header className="header-area header-sticky background-header">
//     <div className="container">
//       <div className="row">
//         <div className="col-12">
//           <nav className="main-nav">
//             <Link to="/" className="logo"><h1>EduSphere</h1></Link>
//             <ul className={open ? "nav show-nav" : "nav"} onClick={() => setOpen(false)}>
//               <li><Link to="/">Home</Link></li>
//               <li><Link to="/event">Events</Link></li>
//               <li><Link to="/service">Services</Link></li>
//               {isLogin && getRole() === "student" && (
//                 <>
//                   <li><Link to="/myregistrations">My Registrations</Link></li>
//                   <li><Link to="/notice">Notices</Link></li>
//                   <li><Link to="/complaint">Complaint</Link></li>
//                   <li><Link to="/profile">Profile</Link></li>
//                 </>
//               )}
//               {isLogin ? (
//                 <li><button onClick={logout} className="logout-btn">Logout</button></li>
//               ) : (
//                 <>
//                   <li><Link to="/login">Login</Link></li>
//                   <li><Link to="/register" className="orange-button">Register</Link></li>
//                 </>
//               )}
//             </ul>
//             <a className="menu-trigger" onClick={() => setOpen(!open)}><span>Menu</span></a>
//           </nav>
//         </div>
//       </div>
//     </div>
//   </header>
// )
// //}
// //>>>>>>> eccdcd52ed481c11af1b017722fbf0a2b4d1ca81
// export default UserHeader;

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
    getIsLogin,
    getRole,
    clearData,
} from "../../services/AuthServices";

import { toast } from "react-toastify";

function UserHeader() {
    const nav = useNavigate();

    const [menuOpen, setMenuOpen] = useState(false);

    const isLogin = getIsLogin();
    const role = getRole();

    const closeMenu = () => {
        setMenuOpen(false);
    };

    const logout = () => {
        clearData();
        closeMenu();

        toast.success("Logout Successfully");
        nav("/login");
    };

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
                        background: #fff !important;
                        border-radius: 0 0 16px 16px !important;
                        box-shadow: 0 12px 28px rgba(0,0,0,0.15) !important;
                        padding: 8px 0 12px !important;
                        overflow: hidden;
                    }

                    .header-area .main-nav .nav.mobile-nav-open > li {
                        height: auto !important;
                        line-height: normal !important;
                        padding: 10px 15px !important;
                        border-bottom: 1px solid #f0eefc;
                    }

                    .header-area .main-nav .nav.mobile-nav-open > li:last-child {
                        border-bottom: none;
                    }

                    .header-area .main-nav .nav.mobile-nav-open > li > a {
                        display: block;
                        color: #1e1e1e !important;
                        font-size: 15px !important;
                        font-weight: 600;
                        text-align: left;
                        height: auto !important;
                        line-height: 1.5 !important;
                    }

                    .header-area .main-nav .nav.mobile-nav-open li.auth-nav-item {
                        padding: 10px 15px !important;
                        display: block !important;
                    }

                    .header-area .main-nav .nav.mobile-nav-open li.auth-nav-item button,
                    .header-area .main-nav .nav.mobile-nav-open li.auth-nav-item a {
                        display: block;
                        width: 100% !important;
                        height: 42px !important;
                        line-height: 42px !important;
                        text-align: center !important;
                        border-radius: 25px !important;
                        background-color: #7a6ad8 !important;
                        color: #fff !important;
                        padding: 0 18px !important;
                    }
                }
            `}</style>

            <header className="header-area header-sticky background-header">
                <div className="container">
                    <div className="row">
                        <div className="col-12">
                            <nav className="main-nav">

                                {/* Logo */}
                                <Link
                                    to="/"
                                    className="logo"
                                    onClick={closeMenu}
                                >
                                    <h1>EduSphere</h1>
                                </Link>

                                {/* Navigation Menu */}
                                <ul
                                    className={
                                        menuOpen
                                            ? "nav mobile-nav-open"
                                            : "nav"
                                    }
                                >
                                    <li className="scroll-to-section">
                                        <Link
                                            to="/"
                                            onClick={closeMenu}
                                        >
                                            Home
                                        </Link>
                                    </li>
                                    <li className="scroll-to-section">
                                        <Link
                                            to="/services"
                                            onClick={closeMenu}
                                        >
                                            Services
                                        </Link>
                                    </li>


                                    <li className="scroll-to-section">
                                        <Link
                                            to="/event"
                                            onClick={closeMenu}
                                        >
                                            Events
                                        </Link>
                                    </li>



                                    {/* Student-specific navigation */}
                                    {isLogin && role === "student" && (
                                        <>
                                            <li>
                                                <Link
                                                    to="/myregistrations"
                                                    onClick={closeMenu}
                                                >
                                                    My Registrations
                                                </Link>
                                            </li>

                                            <li>
                                                <Link
                                                    to="/notice"
                                                    onClick={closeMenu}
                                                >
                                                    Notices
                                                </Link>
                                            </li>

                                            <li>
                                                <Link
                                                    to="/complaint"
                                                    onClick={closeMenu}
                                                >
                                                    Complaint
                                                </Link>
                                            </li>

                                            <li>
                                                <Link
                                                    to="/profile"
                                                    onClick={closeMenu}
                                                >
                                                    Profile
                                                </Link>
                                            </li>
                                        </>
                                    )}
{/* AI Assistant */}
<li className="scroll-to-section">
    <Link
        to="/faculty/chatbot"
        onClick={closeMenu}
    >
        🤖 AI Assistant
    </Link>
</li>
                                    {/* Register button for guests */}
                                    {!isLogin && (
                                        <li className="auth-nav-item">
                                            <Link
                                                to="/register"
                                                style={registerBtnStyle}
                                                onClick={closeMenu}
                                            >
                                                Register
                                            </Link>
                                        </li>
                                    )}

                                    {/* Login / Logout */}
                                    <li className="auth-nav-item">
                                        {isLogin ? (
                                            <button
                                                type="button"
                                                onClick={logout}
                                                style={authBtnStyle}
                                            >
                                                Logout
                                            </button>
                                        ) : (
                                            <Link
                                                to="/login"
                                                style={authBtnStyle}
                                                onClick={closeMenu}
                                            >
                                                Login
                                            </Link>
                                        )}
                                    </li>
                                </ul>

                                {/* Mobile Menu Toggle */}
                                <button
                                    type="button"
                                    className={
                                        menuOpen
                                            ? "menu-trigger active"
                                            : "menu-trigger"
                                    }
                                    onClick={() =>
                                        setMenuOpen((prev) => !prev)
                                    }
                                    aria-label="Toggle navigation"
                                    aria-expanded={menuOpen}
                                    style={{
                                        background: "transparent",
                                        border: "none",
                                    }}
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
