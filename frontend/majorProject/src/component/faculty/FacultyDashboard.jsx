import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { readAllCompetition, readCompByFaculty } from "../../services/CompetitionServices";
import { readRegByComp } from "../../services/CompRegistration";
import { readAllBookingRes, readBookingByUser } from "../../services/BookingResServices";
import { readAllEvent } from "../../services/EventServices";
import { readAllResource } from "../../services/ResourceServices";
import { readAllNotice } from "../../services/NoticeServices";
import { readAllComplaint } from "../../services/ComplaintServices";
import { getUserId } from "../../services/AuthServices";

function FacultyDashboard() {
    const [loading, setLoading] = useState(true);
    const [events, setEvents] = useState([]);
    const [pendingReturns, setPendingReturns] = useState([]);

    const [count, setCount] = useState({
        comps: 0,
        students: 0,
        pending: 0,
        results: 0,
        events: 0,
        resources: 0,
        availableUnits: 0,
        totalUnits: 0,
        requests: 0,
        pendingReturns: 0,
        notices: 0,
        complaints: 0,
    });

    const facultyName = localStorage.getItem("name") || "Faculty";

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        setLoading(true);
        try {
            const userId = getUserId();

            const [
                myCompRes,
                allCompRes,
                myBookRes,
                allBookRes,
                eventRes,
                resourceRes,
                noticeRes,
                complaintRes,
            ] = await Promise.allSettled([
                userId ? readCompByFaculty(userId) : Promise.resolve({ data: { data: [] } }),
                readAllCompetition(),
                userId ? readBookingByUser(userId) : Promise.resolve({ data: { data: [] } }),
                readAllBookingRes(),
                readAllEvent(),
                readAllResource(),
                readAllNotice(),
                readAllComplaint(),
            ]);

            const myComps =
                myCompRes.status === "fulfilled" ? myCompRes.value?.data?.data || [] : [];
            const allComps =
                allCompRes.status === "fulfilled" ? allCompRes.value?.data?.data || [] : [];
            const competitions = myComps.length > 0 ? myComps : allComps;

            let students = 0;
            let pending = 0;
            let results = 0;

            if (competitions.length > 0) {
                const regResponses = await Promise.allSettled(
                    competitions.map((comp) => readRegByComp(comp._id))
                );
                regResponses.forEach((res) => {
                    if (res.status === "fulfilled") {
                        const regs = res.value?.data?.data || [];
                        students += regs.length;
                        pending += regs.filter((s) => s.status === "pending").length;
                        results += regs.filter((s) => s.position).length;
                    }
                });
            }

            const myBookings =
                myBookRes.status === "fulfilled" ? myBookRes.value?.data?.data || [] : [];
            const allBookings =
                allBookRes.status === "fulfilled" ? allBookRes.value?.data?.data || [] : [];
            const bookings = myBookings.length > 0 ? myBookings : allBookings;

            const allEvents =
                eventRes.status === "fulfilled" ? eventRes.value?.data?.data || [] : [];
            const allResources =
                resourceRes.status === "fulfilled" ? resourceRes.value?.data?.data || [] : [];
            const allNotices =
                noticeRes.status === "fulfilled" ? noticeRes.value?.data?.data || [] : [];
            const allComplaints =
                complaintRes.status === "fulfilled" ? complaintRes.value?.data?.data || [] : [];

            const totalUnits = allResources.reduce(
                (sum, r) => sum + (r.totalQuantity > 0 ? r.totalQuantity : r.capacity || 0),
                0
            );
            const availableUnits = allResources.reduce(
                (sum, r) =>
                    sum + (r.totalQuantity > 0 ? r.availableQuantity ?? 0 : r.capacity || 0),
                0
            );

            const unreturned = allBookings.filter(
                (b) => (b.returnStatus || "assigned") === "assigned"
            );

            setEvents(allEvents);
            setPendingReturns(unreturned);
            setCount({
                comps: competitions.length,
                students,
                pending,
                results,
                events: allEvents.length,
                resources: allResources.length,
                availableUnits,
                totalUnits,
                requests: bookings.length,
                pendingReturns: unreturned.length,
                notices: allNotices.length,
                complaints: allComplaints.length,
            });
        } catch (error) {
            console.error("Dashboard loading error:", error);
            toast.error("Unable to load some dashboard data");
        } finally {
            setLoading(false);
        }
    };

    const cards = [
        {
            title: "Competitions",
            value: count.comps,
            subtitle: `${count.students} registered • ${count.results} results`,
            icon: "🏆",
            to: "/faculty/viewCompetition",
            color: "#7a6ad8",
        },
        {
            title: "Events",
            value: count.events,
            subtitle: "Scheduled campus events",
            icon: "📅",
            to: "/faculty/viewevent",
            color: "#0d9488",
        },
        {
            title: "Pending Approvals",
            value: count.pending,
            subtitle: "Student competition approvals",
            icon: "⏳",
            to: "/faculty/viewCompetition",
            color: "#f59e0b",
        },
        {
            title: "Campus Resources",
            value: count.resources,
            subtitle: `${count.availableUnits} / ${count.totalUnits} units available`,
            icon: "📦",
            to: "/faculty/manageResource",
            color: "#2563eb",
        },
        {
            title: "Pending Returns",
            value: count.pendingReturns,
            subtitle: `${count.requests} resource assignments`,
            icon: "🔄",
            to: "/faculty/resourceAllocation",
            color: "#ef4444",
        },
        {
            title: "Notices & Complaints",
            value: count.notices + count.complaints,
            subtitle: `${count.notices} notices • ${count.complaints} complaints`,
            icon: "📢",
            to: "/faculty/addNotice",
            color: "#10b981",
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
                                <p>
                                    Live overview of your competitions, events, and resource allocations.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="home-features py-5">
                <div className="container">
                    <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
                        <div className="section-heading mb-0">
                            <h2>Dashboard Overview</h2>
                            <p className="mb-0">Real-time summary from your campus database.</p>
                        </div>
                        <button
                            type="button"
                            onClick={fetchData}
                            disabled={loading}
                            className="btn btn-sm btn-outline-primary"
                            style={{
                                color: "#7a6ad8",
                                borderColor: "#7a6ad8",
                                borderRadius: "20px",
                                padding: "6px 16px",
                            }}
                        >
                            {loading ? "Refreshing..." : "↻ Refresh"}
                        </button>
                    </div>

                    {loading ? (
                        <div className="text-center py-5">
                            <div
                                className="spinner-border"
                                style={{ color: "#7a6ad8" }}
                                role="status"
                            >
                                <span className="visually-hidden">Loading...</span>
                            </div>
                            <h5 className="mt-3">Loading live dashboard data...</h5>
                        </div>
                    ) : (
                        <>
                            <div className="row g-4 mb-5">
                                {cards.map((card) => (
                                    <div className="col-lg-4 col-md-6" key={card.title}>
                                        <Link
                                            to={card.to}
                                            style={{ textDecoration: "none", color: "inherit" }}
                                        >
                                            <div
                                                className="p-4 h-100"
                                                style={{
                                                    background: "#fff",
                                                    borderRadius: "16px",
                                                    boxShadow: "0 4px 18px rgba(0,0,0,0.07)",
                                                    border: "1px solid #f0eefc",
                                                }}
                                            >
                                                <div className="d-flex justify-content-between align-items-center">
                                                    <div>
                                                        <h6 className="text-muted mb-2">{card.title}</h6>
                                                        <h2
                                                            className="fw-bold mb-1"
                                                            style={{ color: "#1e1e1e" }}
                                                        >
                                                            {card.value}
                                                        </h2>
                                                        <small className="text-secondary">
                                                            {card.subtitle}
                                                        </small>
                                                    </div>

                                                    <div
                                                        className="d-flex align-items-center justify-content-center"
                                                        style={{
                                                            width: "55px",
                                                            height: "55px",
                                                            borderRadius: "14px",
                                                            backgroundColor: `${card.color}18`,
                                                            fontSize: "25px",
                                                        }}
                                                    >
                                                        {card.icon}
                                                    </div>
                                                </div>

                                                <div className="mt-3">
                                                    <span
                                                        style={{
                                                            color: card.color,
                                                            fontWeight: "600",
                                                            fontSize: "13px",
                                                        }}
                                                    >
                                                        View Details →
                                                    </span>
                                                </div>
                                            </div>
                                        </Link>
                                    </div>
                                ))}
                            </div>

                            {/* Live Data Tables */}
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
                                            <h5 className="fw-bold mb-0">Recent Events</h5>
                                            <Link
                                                to="/faculty/addEvent"
                                                className="btn btn-sm btn-primary"
                                                style={{
                                                    backgroundColor: "#7a6ad8",
                                                    borderColor: "#7a6ad8",
                                                    borderRadius: "20px",
                                                }}
                                            >
                                                + Add Event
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
                                                                <td>{ev.venue || "-"}</td>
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
                                            <h5 className="fw-bold mb-0">Pending Resource Returns</h5>
                                            <Link
                                                to="/faculty/resourceAllocation"
                                                className="btn btn-sm btn-primary"
                                                style={{
                                                    backgroundColor: "#7a6ad8",
                                                    borderColor: "#7a6ad8",
                                                    borderRadius: "20px",
                                                }}
                                            >
                                                Assign & Track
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
