// import { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";

// import { clearData, getIsLogin } from "../../services/AuthServices";

// // import { clearData } from "../../services/AuthServices";

// import { toast } from "react-toastify";

// function FacultyHeader() {
//   const nav = useNavigate();

//   const [menuOpen, setMenuOpen] = useState(false);
//   const [openDropdown, setOpenDropdown] = useState(null);
//   const isLogin = getIsLogin();

//   const [open, setOpen] = useState(false);


//   const logout = () => {
//     clearData();
//     setMenuOpen(false);
//     setOpenDropdown(null);
//     toast.success("Logout Successfully");
//     nav("/login");

//   };

//   const closeMenu = () => {
//     setMenuOpen(false);
//     setOpenDropdown(null);
//   };

//   const toggleDropdown = (key, e) => {
//     if (window.innerWidth <= 767) {
//       e.preventDefault();
//       setOpenDropdown((prev) => (prev === key ? null : key));
//     } else {
//       closeMenu();
//     }
//   };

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

//   const navGroups = [
//     {
//       key: "competition",
//       label: "Competition",
//       to: "/faculty/viewCompetition",
//       items: [{ label: "View Competition", to: "/faculty/viewCompetition" }],
//     },
//     {
//       key: "complaint",
//       label: "Complaint",
//       to: "/faculty/addComplaint",
//       items: [{ label: "Add Complaint", to: "/faculty/addComplaint" }],
//     },
//     {
//       key: "event",
//       label: "Event",
//       to: "/faculty/viewevent",
//       items: [
//         { label: "Add Event", to: "/faculty/addEvent" },
//         { label: "View Event", to: "/faculty/viewevent" },
//       ],
//     },
//     {
//       key: "resources",
//       label: "Resources",
//       to: "/faculty/resourceAllocation",
//       items: [
//         { label: "Manage Resources", to: "/faculty/manageResource" },
//         { label: "Assign & Track", to: "/faculty/resourceAllocation" },
//       ],
//     },
//     {
//       key: "notice",
//       label: "Notice",
//       to: "/faculty/addNotice",
//       items: [{ label: "Add Notice", to: "/faculty/addNotice" }],
//     },
//   ];

//   return (
//     <>
//       <style>{`
// .main-nav .nav li.dropdown {
//   position: relative;
// }

// .main-nav .nav li.dropdown .dropdown-menu {
//   display: none;
//   position: absolute;
//   top: 100%;
//   left: 0;
//   min-width: 190px;
//   width: max-content;
//   height: auto;
//   background-color: #fff;
//   padding: 8px 0;
//   margin: 0;
//   list-style: none;
//   border-radius: 8px;
//   box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
//   z-index: 9999;
// }

// @media (min-width: 768px) {
//   .main-nav .nav li.dropdown:hover .dropdown-menu {
//     display: block;
//   }
// }

// .main-nav .nav li.dropdown .dropdown-menu li {
//   display: block;
//   width: 100%;
//   height: auto;
//   margin: 0;
//   padding: 0;
// }

// .main-nav .nav li.dropdown .dropdown-menu li a {
//   display: block;
//   width: 100%;
//   padding: 10px 15px;
//   color: #333;
//   font-size: 14px;
//   line-height: 22px;
//   text-decoration: none;
//   white-space: nowrap;
// }

// .main-nav .nav li.dropdown .dropdown-menu li a:hover {
//   background-color: #f1efff;
//   color: #7266d5;
// }

// .main-nav .nav li.auth-nav-item {
//   display: flex;
//   align-items: flex-start;
//   padding-top: 2px;
// }

// .mobile-chevron {
//   display: none;
// }

// @media (max-width: 767px) {
//   .header-area .main-nav .nav.mobile-nav-open {
//     display: block !important;
//     background: #fff !important;
//     border-radius: 0 0 16px 16px !important;
//     box-shadow: 0 12px 28px rgba(0, 0, 0, 0.15) !important;
//     padding: 6px 0 12px 0 !important;
//     overflow: hidden;
//   }
//   .header-area .main-nav .nav.mobile-nav-open > li {
//     height: auto !important;
//     line-height: normal !important;
//     padding: 0 !important;
//     margin: 0 !important;
//     border-top: none !important;
//     border-bottom: 1px solid #f0eefc;
//     text-align: left !important;
//     background: #fff !important;
//   }
//   .header-area .main-nav .nav.mobile-nav-open > li:last-child {
//     border-bottom: none;
//   }
//   .header-area .main-nav .nav.mobile-nav-open > li > a {
//     display: flex !important;
//     justify-content: space-between;
//     align-items: center;
//     padding: 12px 20px !important;
//     height: auto !important;
//     line-height: 1.4 !important;
//     color: #2b2b2b !important;
//     font-weight: 600 !important;
//     font-size: 15px !important;
//     border-radius: 0 !important;
//     text-align: left !important;
//   }
//   .mobile-chevron {
//     display: inline-block;
//     font-size: 12px;
//     color: #7a6ad8;
//   }
//   .header-area .main-nav .nav.mobile-nav-open li.dropdown .dropdown-menu {
//     position: static !important;
//     width: 100% !important;
//     min-width: 100% !important;
//     box-shadow: none !important;
//     border-radius: 0 !important;
//     background-color: #f7f6fe !important;
//     padding: 4px 0 !important;
//     margin: 0 !important;
//     border: none !important;
//   }
//   .header-area .main-nav .nav.mobile-nav-open li.dropdown.mobile-open .dropdown-menu {
//     display: block !important;
//   }
//   .header-area .main-nav .nav.mobile-nav-open li.dropdown .dropdown-menu li {
//     background: transparent !important;
//     height: auto !important;
//     line-height: normal !important;
//     border: none !important;
//   }
//   .header-area .main-nav .nav.mobile-nav-open li.dropdown .dropdown-menu li a {
//     padding: 9px 20px 9px 34px !important;
//     font-size: 14px !important;
//     font-weight: 400 !important;
//     color: #4a4a4a !important;
//     line-height: 1.4 !important;
//     height: auto !important;
//     text-align: left !important;
//     border-radius: 0 !important;
//   }
//   .header-area .main-nav .nav.mobile-nav-open li.auth-nav-item {
//     padding: 12px 20px 4px 20px !important;
//     display: block !important;
//   }
//   .header-area .main-nav .nav.mobile-nav-open li.auth-nav-item button,
//   .header-area .main-nav .nav.mobile-nav-open li.auth-nav-item a {
//     width: 100% !important;
//     text-align: center !important;
//     background-color: #7a6ad8 !important;
//     color: #fff !important;
//     height: 42px !important;
//     line-height: 42px !important;
//     border-radius: 25px !important;
//     padding: 0 20px !important;
//   }
// }
// `}</style>

//       <header className="header-area header-sticky background-header">
//         <div className="container">
//           <div className="row">
//             <div className="col-12">
//               <nav className="main-nav">
//                 <Link to="/faculty" className="logo" onClick={closeMenu}>
//                   <h1>EduSphere</h1>
//                 </Link>

//                 <ul className={menuOpen ? "nav mobile-nav-open" : "nav"}>
//                   <li className="scroll-to-section">
//                     <Link to="/faculty" onClick={closeMenu}>
//                       Dashboard
//                     </Link>
//                   </li>

//                   {navGroups.map((group) => (
//                     <li
//                       key={group.key}
//                       className={`scroll-to-section dropdown ${
//                         openDropdown === group.key ? "mobile-open" : ""
//                       }`}
//                     >
//                       <Link
//                         to={group.to}
//                         onClick={(e) => toggleDropdown(group.key, e)}
//                       >
//                         <span>{group.label}</span>
//                         <span className="mobile-chevron">
//                           {openDropdown === group.key ? "▲" : "▼"}
//                         </span>
//                       </Link>
//                       <ul className="dropdown-menu">
//                         {group.items.map((item) => (
//                           <li key={item.to}>
//                             <Link to={item.to} onClick={closeMenu}>
//                               {item.label}
//                             </Link>
//                           </li>
//                         ))}
//                       </ul>
//                     </li>
//                   ))}

//                   <li className="auth-nav-item">
//                     {isLogin ? (
//                       <button type="button" onClick={logout} style={authBtnStyle}>
//                         Logout
//                       </button>
//                     ) : (
//                       <Link to="/login" style={authBtnStyle} onClick={closeMenu}>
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


  

//   return (
//     <header className="header-area header-sticky background-header">
//       <div className="container">
//         <div className="row">
//           <div className="col-12">
//             <nav className="main-nav">
//               <Link to="/faculty" className="logo"><h1>EduSphere</h1></Link>
//               <ul className={open ? "nav show-nav" : "nav"} onClick={() => setOpen(false)}>
//                 <li><Link to="/faculty">Dashboard</Link></li>
//                 <li className="dropdown">
//                   <a onClick={(e) => e.preventDefault()}>Competition</a>
//                   <ul className="dropdown-menu">
//                     <li><Link to="/faculty/viewCompetition">My Competitions</Link></li>
//                     <li><Link to="/faculty/viewevent">Events</Link></li>
//                   </ul>
//                 </li>
//                 <li className="dropdown">
//                   <a onClick={(e) => e.preventDefault()}>Resource</a>
//                   <ul className="dropdown-menu">
//                     <li><Link to="/faculty/requestResource">Request Resource</Link></li>
//                     <li><Link to="/faculty/myRequests">My Requests</Link></li>
//                   </ul>
//                 </li>
//                 <li className="dropdown">
//                   <a onClick={(e) => e.preventDefault()}>Notice</a>
//                   <ul className="dropdown-menu">
//                     <li><Link to="/faculty/notices">View Notices</Link></li>
//                     <li><Link to="/faculty/addNotice">Add Notice</Link></li>
//                   </ul>
//                 </li>
//                 <li><Link to="/faculty/complaints">Complaints</Link></li>
//                 <li><Link to="/faculty/profile">Profile</Link></li>
//                 <li><button onClick={logout} className="logout-btn">Logout</button></li>
//               </ul>
//               <a className="menu-trigger" onClick={() => setOpen(!open)}><span>Menu</span></a>
//             </nav>
//           </div>
//         </div>
//       </div>
//     </header>
//   )


// export default FacultyHeader;

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { clearData, getIsLogin } from "../../services/AuthServices";

function FacultyHeader() {
    const nav = useNavigate();

    const [menuOpen, setMenuOpen] = useState(false);
    const [openDropdown, setOpenDropdown] = useState(null);

    const isLogin = getIsLogin();

    const logout = () => {
        clearData();
        closeMenu();
        toast.success("Logout Successfully");
        nav("/login");
    };

    const closeMenu = () => {
        setMenuOpen(false);
        setOpenDropdown(null);
    };

    const toggleDropdown = (key, e) => {
        if (window.innerWidth <= 767) {
            e.preventDefault();

            setOpenDropdown((prev) =>
                prev === key ? null : key
            );
        } else {
            closeMenu();
        }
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

    const navGroups = [
        {
            key: "competition",
            label: "Competition",
            to: "/faculty/viewCompetition",
            items: [
                {
                    label: "My Competitions",
                    to: "/faculty/viewCompetition",
                },
            ],
        },
        {
            key: "complaint",
            label: "Complaint",
            to: "/faculty/addComplaint",
            items: [
                {
                    label: "Add Complaint",
                    to: "/faculty/addComplaint",
                },
                {
                    label: "View Complaints",
                    to: "/faculty/complaints",
                },
            ],
        },
        {
            key: "event",
            label: "Event",
            to: "/faculty/viewevent",
            items: [
                {
                    label: "Add Event",
                    to: "/faculty/addEvent",
                },
                {
                    label: "View Events",
                    to: "/faculty/viewevent",
                },
            ],
        },
        {
            key: "resources",
            label: "Resources",
            to: "/faculty/requestResource",
            items: [
                {
                    label: "Request Resource",
                    to: "/faculty/requestResource",
                },
                {
                    label: "My Requests",
                    to: "/faculty/myRequests",
                },
                {
                    label: "Manage Resources",
                    to: "/faculty/manageResource",
                },
                {
                    label: "Assign & Track",
                    to: "/faculty/resourceAllocation",
                },
            ],
        },
        {
            key: "notice",
            label: "Notice",
            to: "/faculty/notices",
            items: [
                {
                    label: "View Notices",
                    to: "/faculty/notices",
                },
                {
                    label: "Add Notice",
                    to: "/faculty/addNotice",
                },
            ],
        },
        {
            key: "profile",
            label: "Profile",
            to: "/faculty/profile",
            items: [
                {
                    label: "My Profile",
                    to: "/faculty/profile",
                },
            ],
        },
    ];

    return (
        <>
            <style>{`
                .main-nav .nav li.dropdown {
                    position: relative;
                }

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
                    box-shadow: 0 4px 12px rgba(0,0,0,0.15);
                    z-index: 9999;
                }

                @media (min-width: 768px) {
                    .main-nav .nav li.dropdown:hover > .dropdown-menu {
                        display: block;
                    }
                }

                .main-nav .nav li.dropdown .dropdown-menu li {
                    display: block;
                    width: 100%;
                    height: auto;
                    margin: 0;
                    padding: 0;
                }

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

                .main-nav .nav li.dropdown .dropdown-menu li a:hover {
                    background-color: #f1efff;
                    color: #7266d5;
                }

                .main-nav .nav li.auth-nav-item {
                    display: flex;
                    align-items: flex-start;
                    padding-top: 2px;
                }

                .mobile-chevron {
                    display: none;
                }

                @media (max-width: 767px) {
                    .header-area .main-nav .nav.mobile-nav-open {
                        display: block !important;
                        background: #fff !important;
                        border-radius: 0 0 16px 16px !important;
                        box-shadow: 0 12px 28px rgba(0,0,0,0.15) !important;
                        padding: 6px 0 12px !important;
                        overflow: hidden;
                    }

                    .header-area .main-nav .nav.mobile-nav-open > li {
                        height: auto !important;
                        line-height: normal !important;
                        padding: 0 !important;
                        margin: 0 !important;
                        border-top: none !important;
                        border-bottom: 1px solid #f0eefc;
                        text-align: left !important;
                        background: #fff !important;
                    }

                    .header-area .main-nav .nav.mobile-nav-open > li:last-child {
                        border-bottom: none;
                    }

                    .header-area .main-nav .nav.mobile-nav-open > li > a {
                        display: flex !important;
                        justify-content: space-between;
                        align-items: center;
                        padding: 12px 20px !important;
                        height: auto !important;
                        line-height: 1.4 !important;
                        color: #2b2b2b !important;
                        font-weight: 600 !important;
                        font-size: 15px !important;
                        border-radius: 0 !important;
                        text-align: left !important;
                    }

                    .mobile-chevron {
                        display: inline-block;
                        font-size: 12px;
                        color: #7a6ad8;
                    }

                    .header-area .main-nav .nav.mobile-nav-open li.dropdown .dropdown-menu {
                        position: static !important;
                        width: 100% !important;
                        min-width: 100% !important;
                        box-shadow: none !important;
                        border-radius: 0 !important;
                        background-color: #f7f6fe !important;
                        padding: 4px 0 !important;
                        margin: 0 !important;
                        border: none !important;
                    }

                    .header-area .main-nav .nav.mobile-nav-open li.dropdown.mobile-open .dropdown-menu {
                        display: block !important;
                    }

                    .header-area .main-nav .nav.mobile-nav-open li.dropdown .dropdown-menu li {
                        background: transparent !important;
                        height: auto !important;
                        line-height: normal !important;
                        border: none !important;
                    }

                    .header-area .main-nav .nav.mobile-nav-open li.dropdown .dropdown-menu li a {
                        padding: 9px 20px 9px 34px !important;
                        font-size: 14px !important;
                        font-weight: 400 !important;
                        color: #4a4a4a !important;
                        line-height: 1.4 !important;
                        height: auto !important;
                        text-align: left !important;
                        border-radius: 0 !important;
                    }

                    .header-area .main-nav .nav.mobile-nav-open li.auth-nav-item {
                        padding: 12px 20px 4px !important;
                        display: block !important;
                    }

                    .header-area .main-nav .nav.mobile-nav-open li.auth-nav-item button,
                    .header-area .main-nav .nav.mobile-nav-open li.auth-nav-item a {
                        width: 100% !important;
                        text-align: center !important;
                        background-color: #7a6ad8 !important;
                        color: #fff !important;
                        height: 42px !important;
                        line-height: 42px !important;
                        border-radius: 25px !important;
                        padding: 0 20px !important;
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
                                    to="/faculty"
                                    className="logo"
                                    onClick={closeMenu}
                                >
                                    <h1>EduSphere</h1>
                                </Link>

                                {/* Navigation */}
                                <ul
                                    className={
                                        menuOpen
                                            ? "nav mobile-nav-open"
                                            : "nav"
                                    }
                                >
                                    {/* Dashboard */}
                                    <li className="scroll-to-section">
                                        <Link
                                            to="/faculty"
                                            onClick={closeMenu}
                                        >
                                            Dashboard
                                        </Link>
                                    </li>

                                    {/* Navigation Groups */}
                                    {navGroups.map((group) => (
                                        <li
                                            key={group.key}
                                            className={`scroll-to-section dropdown ${
                                                openDropdown === group.key
                                                    ? "mobile-open"
                                                    : ""
                                            }`}
                                        >
                                            <Link
                                                to={group.to}
                                                onClick={(e) =>
                                                    toggleDropdown(
                                                        group.key,
                                                        e
                                                    )
                                                }
                                            >
                                                <span>{group.label}</span>

                                                <span className="mobile-chevron">
                                                    {openDropdown === group.key
                                                        ? "▲"
                                                        : "▼"}
                                                </span>
                                            </Link>

                                            <ul className="dropdown-menu">
                                                {group.items.map((item) => (
                                                    <li key={item.to}>
                                                        <Link
                                                            to={item.to}
                                                            onClick={closeMenu}
                                                        >
                                                            {item.label}
                                                        </Link>
                                                    </li>
                                                ))}
                                            </ul>
                                        </li>
                                    ))}

{/* AI Assistant */}
<li className="scroll-to-section">
    <Link
        to="/faculty/chatbot"
        onClick={closeMenu}
    >
        🤖 AI Assistant
    </Link>
</li>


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

                                {/* Mobile Menu Button */}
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

export default FacultyHeader;
