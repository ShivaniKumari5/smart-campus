
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { readAllComplaint } from "../../services/ComplaintServices";
import { readAllUser } from "../../services/UserServices";
import { readAllEvent } from "../../services/EventServices";
import { useNavigate } from "react-router-dom";
import { readAllCompetition } from "../../services/CompetitionServices";
import { readAllResource } from "../../services/ResourceServices";

function Dashboard() {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);

    const [stats, setStats] = useState({
        students: 0,
        faculty: 0,
        events: 0,
        competitions: 0,
        resources: 0,
        complaints: 0,
        pendingComplaints: 0
    });

    const [recentComplaints, setRecentComplaints] = useState([]);

    useEffect(() => {
        fetchDashboardData();
    }, []);

    // Fetch Dashboard Data
    const fetchDashboardData = async () => {
        try {
            setLoading(true);

            const complaintRes = await readAllComplaint();
            const userRes = await readAllUser();
            const eventRes = await readAllEvent();


            if (userRes.data.success) {
                const users = userRes.data.data || [];

                const students = users.filter(
                    user => user.role === "student"
                ).length;

                const faculty = users.filter(
                    user => user.role === "faculty"
                ).length;

                setStats(prev => ({
                    ...prev,
                    students: students,
                    faculty: faculty
                }));
            }

            if (complaintRes.data.success) {

                const complaints = complaintRes.data.data || [];

                const pending = complaints.filter(item =>
                    ["submitted", "pending"].includes(
                        item.complaintStatus?.toLowerCase()
                    )
                );

                // Sort latest complaints first
                const sortedComplaints = [...complaints].sort(
                    (a, b) =>
                        new Date(b.createdAt) - new Date(a.createdAt)
                );

                setRecentComplaints(sortedComplaints.slice(0, 5));

                setStats(prev => ({
                    ...prev,
                    complaints: complaints.length,
                    pendingComplaints: pending.length
                }));
            }


            if (eventRes.data.success) {
                const events = eventRes.data.data || [];

                setStats(prev => ({
                    ...prev,
                    events: events.length
                }));
            }
            const competitionRes = await readAllCompetition();

            if (competitionRes.data.success) {
                const competitions = competitionRes.data.data || [];

                setStats(prev => ({
                    ...prev,
                    competitions: competitions.length
                }));
            }
            const resourceRes = await readAllResource();

            if (resourceRes.data.success) {
                const resources = resourceRes.data.data || [];

                setStats(prev => ({
                    ...prev,
                    resources: resources.length
                }));
            }

        } catch (error) {
            console.log(error);
            toast.error("Unable to load dashboard data");
        } finally {
            setLoading(false);
        }
    };

    // Dashboard Cards
    const dashboardCards = [
        {
            title: "Total Students",
            value: stats.students,
            icon: "fa fa-users",
            color: "#726bff"
        },
        {
            title: "Total Faculty",
            value: stats.faculty,
            icon: "fa fa-user-tie",
            color: "#ff6b6b"
        },
        {
            title: "Total Events",
            value: stats.events,
            icon: "fa fa-calendar",
            color: "#20c997"
        },
        {
            title: "Total Competitions",
            value: stats.competitions,
            icon: "fa fa-trophy",
            color: "#ffc107"
        },
        {
            title: "Campus Resources",
            value: stats.resources,
            icon: "fa fa-building",
            color: "#17a2b8"
        },
        {
            title: "Total Complaints",
            value: stats.complaints,
            icon: "fa fa-comments",
            color: "#fd7e14"
        },
        {
            title: "Pending Complaints",
            value: stats.pendingComplaints,
            icon: "fa fa-clock",
            color: "#dc3545"
        }
    ];

    return (
        <>
            {/* PAGE HEADING */}
            <div className="page-heading">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-12">
                            <div className="header-text">
                                <h2>Admin Dashboard</h2>
                                <p>
                                    Welcome to Smart Campus Management System
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="contact-us section">
                <div className="container">

                    {/* DASHBOARD TITLE */}
                    <div className="section-heading mb-4">
                        <h2>Dashboard Overview</h2>
                        <p>
                            Monitor and manage your college activities
                            from one place.
                        </p>
                    </div>

                    {/* STATISTICS CARDS */}
                    <div className="row">

                        {dashboardCards.map((card, index) => (
                            <div
                                className="col-lg-3 col-md-6 mb-4"
                                key={index}
                            >
                                <div
                                    className="p-4 h-100"
                                    style={{
                                        background: "#fff",
                                        borderRadius: "15px",
                                        boxShadow: "0 3px 15px rgba(0,0,0,0.08)"
                                    }}
                                >
                                    <div className="d-flex justify-content-between align-items-center">

                                        <div>
                                            <h6>{card.title}</h6>

                                            <h2 className="mt-3">
                                                {loading ? "..." : card.value}
                                            </h2>
                                        </div>

                                        <div
                                            style={{
                                                background: card.color,
                                                color: "#fff",
                                                padding: "15px",
                                                borderRadius: "12px",
                                                fontSize: "22px"
                                            }}
                                        >
                                            <i className={card.icon}></i>
                                        </div>

                                    </div>
                                </div>
                            </div>
                        ))}

                    </div>

                    {/* RECENT COMPLAINTS */}
                    <div className="row mt-4">
                        <div className="col-lg-12">

                            <div className="contact-us-content p-4">

                                <div className="section-heading">
                                    <h2>Recent Complaints</h2>
                                    <p>
                                        Latest complaints submitted by
                                        students and faculty members.
                                    </p>
                                </div>

                                <div className="table-responsive">

                                    <table className="table table-hover">

                                        <thead>
                                            <tr>
                                                <th>Sr. No.</th>
                                                <th>Complaint Title</th>
                                                <th>Category</th>
                                                <th>Description</th>
                                                <th>Status</th>
                                            </tr>
                                        </thead>

                                        <tbody>

                                            {loading ? (
                                                <tr>
                                                    <td colSpan="5" className="text-center">
                                                        Loading complaints...
                                                    </td>
                                                </tr>
                                            ) : recentComplaints.length > 0 ? (

                                                recentComplaints.map((item, index) => (
                                                    <tr key={item._id || index}>

                                                        <td>{index + 1}</td>

                                                        <td>{item.title}</td>

                                                        <td>
                                                            {item.category}
                                                        </td>

                                                        <td>
                                                            {item.description?.length > 45
                                                                ? item.description.substring(0, 45) + "..."
                                                                : item.description}
                                                        </td>

                                                        <td>
                                                            <span
                                                                className={`badge ${item.complaintStatus === "resolved"
                                                                    ? "bg-success"
                                                                    : item.complaintStatus === "rejected"
                                                                        ? "bg-danger"
                                                                        : "bg-warning text-dark"
                                                                    }`}
                                                            >
                                                                {item.complaintStatus}
                                                            </span>
                                                        </td>

                                                    </tr>
                                                ))

                                            ) : (
                                                <tr>
                                                    <td colSpan="5" className="text-center">
                                                        No complaints found
                                                    </td>
                                                </tr>
                                            )}

                                        </tbody>

                                    </table>

                                </div>

                            </div>

                        </div>
                    </div>

                    {/* QUICK ACTIONS */}
                    <div className="row mt-5">

                        <div className="col-lg-12">
                            <div className="section-heading">
                                <h2>Quick Actions</h2>
                                <p>
                                    Quickly access important admin modules.
                                </p>
                            </div>
                        </div>

                        {[
                            {
                                title: "Manage Students",
                                icon: "fa fa-users",
                                path: "/admin/manageUser"
                            },
                            {
                                title: "Manage Faculty",
                                icon: "fa fa-user-tie",
                                path: "/admin/manageUser"
                            },
                            {
                                title: "Manage Events",
                                icon: "fa fa-calendar",
                                path: "/admin/manageEvent"
                            },
                            {
                                title: "Manage Competitions",
                                icon: "fa fa-trophy",
                                path: "/admin/manageCompetition"
                            },
                            {
                                title: "Manage Resources",
                                icon: "fa fa-building",
                                path: "/admin/manageResource"
                            },
                            {
                                title: "Manage Complaints",
                                icon: "fa fa-comments",
                                path: "/admin/manageComp"
                            },
                            {
                                title: "Manage Notices",
                                icon: "fa fa-bullhorn",
                                path: "/admin/manageNotice"
                            },
                            {
                                title: "Manage Certificates",
                                icon: "fa fa-certificate",
                                path: null
                            }
                        ].map((item, index) => (
                            <div className="col-lg-3 col-md-6 mb-4" key={index}>
                                <div
                                    className="contact-us-content text-center p-4 h-100"
                                    onClick={() => {
                                        if (item.path) {
                                            navigate(item.path);
                                        } else {
                                            toast.info("Certificate management page is not available yet.");
                                        }
                                    }}
                                    style={{
                                        cursor: "pointer",
                                        transition: "0.3s"
                                    }}
                                >
                                    <i
                                        className={item.icon}
                                        style={{
                                            fontSize: "30px",
                                            color: "#f48840"
                                        }}
                                    ></i>
                                    <h6 className="mt-3">
                                        {item.title}
                                    </h6>

                                </div>
                            </div>

                        ))}

                    </div>

                </div>
            </div>
        </>
    );
}

export default Dashboard;
