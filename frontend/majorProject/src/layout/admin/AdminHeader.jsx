
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { clearData, getIsLogin } from "../../services/AuthServices";

function AdminHeader() {
    const nav = useNavigate();

    const [menuOpen, setMenuOpen] = useState(false);
    const [openDropdown, setOpenDropdown] = useState(null);

    const isLogin = getIsLogin();

    const logout = () => {
        clearData();
        setMenuOpen(false);
        setOpenDropdown(null);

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
            key: "complaint",
            label: "Complaint",
            to: "/admin/manageComp",
            items: [
                { label: "Manage Complaint", to: "/admin/manageComp" },
            ],
        },
        {
            key: "event",
            label: "Event",
            to: "/admin/manageEvent",
            items: [
                { label: "Add Event", to: "/admin/addEvent" },
                { label: "Manage Event", to: "/admin/manageEvent" },
            ],
        },
        {
            key: "notice",
            label: "Notice",
            to: "/admin/manageNotice",
            items: [
                { label: "Add Notice", to: "/admin/addNotice" },
                { label: "Manage Notice", to: "/admin/manageNotice" },
            ],
        },
        {
            key: "resource",
            label: "Resource",
            to: "/admin/manageResource",
            items: [
                { label: "Add Resources", to: "/admin/addResource" },
                { label: "Manage Resources", to: "/admin/manageResource" },
                { label: "Resource Requests", to: "/admin/manageResBooking" },
            ],
        },
        {
            key: "booking",
            label: "Bookings",
            to: "/admin/manageResBooking",
            items: [
                { label: "Manage Bookings", to: "/admin/manageResBooking" },
            ],
        },
        {
            key: "user",
            label: "User",
            to: "/admin/manageUser",
            items: [
                { label: "Manage User", to: "/admin/manageUser" },
                { label: "Add Faculty", to: "/admin/addFaculty" },
            ],
        },
        {
            key: "competition",
            label: "Competition",
            to: "/admin/manageCompetition",
            items: [
                { label: "Add Competition", to: "/admin/addCompetition" },
                { label: "Manage Competition", to: "/admin/manageCompetition" },
                { label: "Registrations", to: "/admin/manageReg" },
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

                                <Link
                                    to="/admin"
                                    className="logo"
                                    onClick={closeMenu}
                                >
                                    <h1>EduSphere</h1>
                                </Link>

                                <ul
                                    className={
                                        menuOpen
                                            ? "nav mobile-nav-open"
                                            : "nav"
                                    }
                                >
                                    {navGroups.map((group) => (
                                        <li
                                            key={group.key}
                                            className={`scroll-to-section dropdown ${openDropdown === group.key
                                                    ? "mobile-open"
                                                    : ""
                                                }`}
                                        >
                                            <Link
                                                to={group.to}
                                                onClick={(e) =>
                                                    toggleDropdown(group.key, e)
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
                                            to="/admin/chatbot"
                                            onClick={closeMenu}
                                        >
                                            🤖 AI Assistant
                                        </Link>
                                    </li>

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

export default AdminHeader;
