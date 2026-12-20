import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { readAllEvent } from "../../services/EventServices";
import { readAllCompetition } from "../../services/CompetitionServices";
import { readAllResource } from "../../services/ResourceServices";
import { readAllBookingRes } from "../../services/BookingResServices";
import { readAllNotice } from "../../services/NoticeServices";
import { readAllComplaint } from "../../services/ComplaintServices";

function FacultyDashboard() {
    const [loading, setLoading] = useState(true);
    const [events, setEvents] = useState([]);
    const [competitions, setCompetitions] = useState([]);
    const [resources, setResources] = useState([]);
    const [allocations, setAllocations] = useState([]);
    const [notices, setNotices] = useState([]);
    const [complaints, setComplaints] = useState([]);

    const facultyName = localStorage.getItem("name") || "Faculty";

    useEffect(() => {
        fetchDashboardData();
    }, []);

    const fetchDashboardData = async () => {
        setLoading(true);
        try {
            const [evRes, compRes, resRes, bookRes, noticeRes, compntRes] =
                await Promise.all([
                    readAllEvent(),
                    readAllCompetition(),
                    readAllResource(),
                    readAllBookingRes(),
                    readAllNotice(),
                    readAllComplaint(),
                ]);

            setEvents(evRes.data?.data || []);
            setCompetitions(compRes.data?.data || []);
            setResources(resRes.data?.data || []);
            setAllocations(bookRes.data?.data || []);
            setNotices(noticeRes.data?.data || []);
            setComplaints(compntRes.data?.data || []);
        } catch (err) {
            console.error("Dashboard load error:", err);
            toast.error("Unable to load dashboard data");
        } finally {
            setLoading(false);
        }
    };

    const totalResourceUnits = resources.reduce(
        (sum, r) => sum + (r.totalQuantity > 0 ? r.totalQuantity : r.capacity || 0),
        0
    );
    const availableResourceUnits = resources.reduce(
        (sum, r) =>
            sum +
            (r.totalQuantity > 0 ? r.availableQuantity ?? 0 : r.capacity || 0),
        0
    );
    const pendingReturns = allocations.filter(
        (a) => (a.returnStatus || "assigned") === "assigned"
    );

    const statCards = [
        {
            title: "Total Events",
            value: events.length,
            subtitle: "Across competitions",
            icon: "fa fa-calendar",
            color: "#7a6ad8",
            links: [
                { to: "/faculty/addEvent", label: "+ Add Event", primary: true },
                { to: "/faculty/viewevent", label: "View All", primary: false },
            ],
        },
        {
            title: "Competitions",
            value: competitions.length,
            subtitle: "Active competitions",
            icon: "fa fa-trophy",
            color: "#f59e0b",
            links: [
                { to: "/faculty/viewCompetition", label: "View Competitions", primary: false },
            ],
        },
        {
            title: "Campus Resources",
            value: resources.length,
            subtitle: `${availableResourceUnits} / ${totalResourceUnits} units available`,
            icon: "fa fa-cubes",
            color: "#10b981",
            links: [
                { to: "/faculty/manageResource", label: "Manage Inventory", primary: true },
            ],
        },
        {
            title: "Pending Returns",
            value: pendingReturns.length,
            subtitle: `${allocations.length} total assignments`,
            icon: "fa fa-undo",
            color: "#ef4444",
            links: [
                { to: "/faculty/resourceAllocation", label: "Assign & Track", primary: true },
            ],
        },
        {
            title: "Notices",
            value: notices.length,
            subtitle: "Published announcements",
            icon: "fa fa-bullhorn",
            color: "#06b6d4",
            links: [
                { to: "/faculty/addNotice", label: "+ Add Notice", primary: false },
            ],
        },
        {
            title: "Complaints",
            value: complaints.length,
            subtitle: "Submitted reports",
            icon: "fa fa-comments",
            color: "#f97316",
            links: [
                { to: "/faculty/addComplaint", label: "Raise Complaint", primary: false },
            ],
        },
    ];

    return (
        <>
            <div className="page-heading">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-12">
                            <div className="header-text">
                                <h2>Welcome, {facultyName}</h2>
                                <p>Faculty Dashboard — Events, Competitions & Resource Management</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="contact-us section">
                <div className="container">
                    <div className="section-heading mb-4">
                        <h2>Dashboard Overview</h2>
                        <p>Live summary of your events, resources, and pending returns.</p>
                    </div>

                    {loading ? (
                        <div className="text-center py-5">
                            <h4>Loading dashboard data...</h4>
                        </div>
                    ) : (
                        <>
                            <div className="row g-4 mb-5">
                                {statCards.map((card) => (
                                    <div className="col-lg-4 col-md-6" key={card.title}>
                                        <div
                                            className="p-4 h-100 d-flex flex-column justify-content-between"
                                            style={{
                                                background: "#fff",
                                                borderRadius: "16px",
                                                boxShadow: "0 4px 18px rgba(0,0,0,0.07)",
                                                border: "1px solid #f0eefc",
                                            }}
                                        >
                                            <div className="d-flex justify-content-between align-items-start">
                                                <div>
                                                    <h6 className="text-muted mb-2">{card.title}</h6>
                                                    <h2 className="fw-bold mb-1" style={{ color: "#1e1e1e" }}>
                                                        {card.value}
                                                    </h2>
                                                    <small className="text-secondary">{card.subtitle}</small>
                                                </div>
                                                <div
                                                    className="d-flex align-items-center justify-content-center"
                                                    style={{
                                                        width: "48px",
                                                        height: "48px",
                                                        borderRadius: "12px",
                                                        backgroundColor: `${card.color}18`,
                                                        color: card.color,
                                                        fontSize: "20px",
                                                    }}
                                                >
                                                    <i className={card.icon}></i>
                                                </div>
                                            </div>

                                            <div className="d-flex gap-2 mt-4 flex-wrap">
                                                {card.links.map((lnk) => (
                                                    <Link
                                                        key={lnk.to}
                                                        to={lnk.to}
                                                        className={`btn btn-sm ${
                                                            lnk.primary ? "btn-primary" : "btn-outline-primary"
                                                        }`}
                                                        style={
                                                            lnk.primary
                                                                ? {
                                                                      backgroundColor: "#7a6ad8",
                                                                      borderColor: "#7a6ad8",
                                                                      borderRadius: "20px",
                                                                      padding: "6px 14px",
                                                                  }
                                                                : {
                                                                      color: "#7a6ad8",
                                                                      borderColor: "#7a6ad8",
                                                                      borderRadius: "20px",
                                                                      padding: "6px 14px",
                                                                  }
                                                        }
                                                    >
                                                        {lnk.label}
                                                    </Link>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="row g-4">
                                <div className="col-lg-6">
                                    <div
                                        className="p-4 h-100"
                                        style={{
                                            background: "#fff",
                                            borderRadius: "16px",
                                            boxShadow: "0 4px 18px rgba(0,0,0,0.07)",
                                            border: "1px solid #f0eefc",
                                        }}
                                    >
                                        <div className="d-flex justify-content-between align-items-center mb-3">
                                            <h5 className="mb-0 fw-bold">Recent Events</h5>
                                            <Link to="/faculty/viewevent" className="btn btn-sm btn-link" style={{ color: "#7a6ad8" }}>
                                                View All
                                            </Link>
                                        </div>
                                        <div className="table-responsive">
                                            <table className="table table-hover align-middle mb-0">
                                                <thead className="table-light">
                                                    <tr>
                                                        <th>Event</th>
                                                        <th>Competition</th>
                                                        <th>Venue</th>
                                                        <th>Date</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {events.length > 0 ? (
                                                        events.slice(0, 5).map((ev) => (
                                                            <tr key={ev._id}>
                                                                <td className="fw-semibold">{ev.title}</td>
                                                                <td>{ev.competitionId?.title || "General"}</td>
                                                                <td>{ev.venue}</td>
                                                                <td>
                                                                    {ev.eventDate
                                                                        ? new Date(ev.eventDate).toLocaleDateString()
                                                                        : "-"}
                                                                </td>
                                                            </tr>
                                                        ))
                                                    ) : (
                                                        <tr>
                                                            <td colSpan="4" className="text-center text-muted py-3">
                                                                No events found.
                                                            </td>
                                                        </tr>
                                                    )}
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>
                                </div>

                                <div className="col-lg-6">
                                    <div
                                        className="p-4 h-100"
                                        style={{
                                            background: "#fff",
                                            borderRadius: "16px",
                                            boxShadow: "0 4px 18px rgba(0,0,0,0.07)",
                                            border: "1px solid #f0eefc",
                                        }}
                                    >
                                        <div className="d-flex justify-content-between align-items-center mb-3">
                                            <h5 className="mb-0 fw-bold">Pending Resource Returns</h5>
                                            <Link to="/faculty/resourceAllocation" className="btn btn-sm btn-link" style={{ color: "#7a6ad8" }}>
                                                Manage
                                            </Link>
                                        </div>
                                        <div className="table-responsive">
                                            <table className="table table-hover align-middle mb-0">
                                                <thead className="table-light">
                                                    <tr>
                                                        <th>Event</th>
                                                        <th>Resource</th>
                                                        <th>Qty</th>
                                                        <th>Action</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {pendingReturns.length > 0 ? (
                                                        pendingReturns.slice(0, 5).map((item) => (
                                                            <tr key={item._id}>
                                                                <td className="fw-semibold">
                                                                    {item.eventId?.title || item.purpose || "N/A"}
                                                                </td>
                                                                <td>{item.resourceId?.name || "N/A"}</td>
                                                                <td>
                                                                    <span className="badge bg-warning text-dark">
                                                                        {item.quantity || 1}
                                                                    </span>
                                                                </td>
                                                                <td>
                                                                    <Link
                                                                        to="/faculty/resourceAllocation"
                                                                        className="btn btn-sm btn-outline-primary"
                                                                        style={{
                                                                            color: "#7a6ad8",
                                                                            borderColor: "#7a6ad8",
                                                                        }}
                                                                    >
                                                                        Update
                                                                    </Link>
                                                                </td>
                                                            </tr>
                                                        ))
                                                    ) : (
                                                        <tr>
                                                            <td colSpan="4" className="text-center text-muted py-3">
                                                                No pending resource returns.
                                                            </td>
                                                        </tr>
                                                    )}
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </>
    );
}

export default FacultyDashboard;
