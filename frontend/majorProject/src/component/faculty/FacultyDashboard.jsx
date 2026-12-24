
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { readCompByFaculty } from "../../services/CompetitionServices";
import { readRegByComp } from "../../services/CompRegistration";
import { readBookingByUser } from "../../services/BookingResServices";
import { getUserId } from "../../services/AuthServices";

function FacultyDashboard() {
    const [loading, setLoading] = useState(true);

    const [count, setCount] = useState({
        comps: 0,
        students: 0,
        pending: 0,
        results: 0,
        requests: 0,
        approved: 0,
    });

    const facultyName = localStorage.getItem("name") || "Faculty";

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        setLoading(true);

        try {
            const userId = getUserId();

            // Fetch competitions created by this faculty
            const compRes = await readCompByFaculty(userId);
            const competitions = compRes?.data?.data || [];

            let students = 0;
            let pending = 0;
            let results = 0;

            // Fetch registrations for each competition
            const registrationResponses = await Promise.all(
                competitions.map((comp) => readRegByComp(comp._id))
            );

            registrationResponses.forEach((res) => {
                const registrations = res?.data?.data || [];

                students += registrations.length;

                pending += registrations.filter(
                    (student) => student.status === "pending"
                ).length;

                results += registrations.filter(
                    (student) => student.position
                ).length;
            });

            // Fetch faculty resource booking requests
            const bookingRes = await readBookingByUser(userId);
            const bookings = bookingRes?.data?.data || [];

            setCount({
                comps: competitions.length,
                students,
                pending,
                results,
                requests: bookings.length,
                approved: bookings.filter(
                    (booking) => booking.bookingStatus === "approved"
                ).length,
            });
        } catch (error) {
            console.error("Dashboard loading error:", error);
        } finally {
            setLoading(false);
        }
    };

    const cards = [
        {
            title: "My Competitions",
            value: count.comps,
            icon: "🏆",
            to: "/faculty/viewCompetition",
            color: "#7a6ad8",
        },
        {
            title: "Registered Students",
            value: count.students,
            icon: "🎓",
            to: "/faculty/viewCompetition",
            color: "#0d9488",
        },
        {
            title: "Pending Approvals",
            value: count.pending,
            icon: "⏳",
            to: "/faculty/viewCompetition",
            color: "#f59e0b",
        },
        {
            title: "Results Declared",
            value: count.results,
            icon: "🥇",
            to: "/faculty/viewCompetition",
            color: "#2563eb",
        },
        {
            title: "Resource Requests",
            value: count.requests,
            icon: "📦",
            to: "/faculty/myRequests",
            color: "#f97316",
        },
        {
            title: "Approved Resources",
            value: count.approved,
            icon: "✅",
            to: "/faculty/myRequests",
            color: "#10b981",
        },
    ];

    return (
        <>
            {/* Dashboard Header */}
            <div className="page-heading">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-12">
                            <div className="header-text">
                                <h2>Welcome, {facultyName}</h2>
                                <p>
                                    Manage your competitions, students and
                                    resource requests.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Dashboard Content */}
            <div className="home-features">
                <div className="container">

                    <div className="section-heading mb-4">
                        <h2>Dashboard Overview</h2>
                        <p>
                            Here's a summary of your competitions and
                            resource management activities.
                        </p>
                    </div>

                    {loading ? (
                        <div className="text-center py-5">
                            <div
                                className="spinner-border"
                                style={{ color: "#7a6ad8" }}
                                role="status"
                            >
                                <span className="visually-hidden">
                                    Loading...
                                </span>
                            </div>
                            <h5 className="mt-3">
                                Loading dashboard data...
                            </h5>
                        </div>
                    ) : (
                        <>
                            <div className="row g-4 mb-5">
                                {cards.map((card) => (
                                    <div
                                        className="col-lg-4 col-md-6 mb-3"
                                        key={card.title}
                                    >
                                        <Link
                                            to={card.to}
                                            style={{
                                                textDecoration: "none",
                                                color: "inherit",
                                            }}
                                        >
                                            <div
                                                className="p-4 h-100"
                                                style={{
                                                    background: "#fff",
                                                    borderRadius: "16px",
                                                    boxShadow:
                                                        "0 4px 18px rgba(0,0,0,0.07)",
                                                    border: "1px solid #f0eefc",
                                                    transition:
                                                        "transform 0.2s",
                                                }}
                                            >
                                                <div className="d-flex justify-content-between align-items-center">
                                                    <div>
                                                        <h6 className="text-muted mb-2">
                                                            {card.title}
                                                        </h6>

                                                        <h2
                                                            className="fw-bold mb-0"
                                                            style={{
                                                                color: "#1e1e1e",
                                                            }}
                                                        >
                                                            {card.value}
                                                        </h2>
                                                    </div>

                                                    <div
                                                        className="d-flex align-items-center justify-content-center"
                                                        style={{
                                                            width: "55px",
                                                            height: "55px",
                                                            borderRadius: "14px",
                                                            backgroundColor:
                                                                `${card.color}18`,
                                                            fontSize: "25px",
                                                        }}
                                                    >
                                                        {card.icon}
                                                    </div>
                                                </div>

                                                <div className="mt-4">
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

                            {/* Quick Actions */}
                            <div className="row g-4">
                                <div className="col-lg-6">
                                    <div
                                        className="p-4 h-100"
                                        style={{
                                            background: "#fff",
                                            borderRadius: "16px",
                                            boxShadow:
                                                "0 4px 18px rgba(0,0,0,0.07)",
                                            border: "1px solid #f0eefc",
                                        }}
                                    >
                                        <h5 className="fw-bold mb-3">
                                            Competition Management
                                        </h5>

                                        <p className="text-muted">
                                            Manage your competitions and
                                            monitor student registrations.
                                        </p>

                                        <Link
                                            to="/faculty/viewCompetition"
                                            className="btn btn-primary"
                                            style={{
                                                backgroundColor: "#7a6ad8",
                                                borderColor: "#7a6ad8",
                                                borderRadius: "20px",
                                            }}
                                        >
                                            View Competitions
                                        </Link>
                                    </div>
                                </div>

                                <div className="col-lg-6">
                                    <div
                                        className="p-4 h-100"
                                        style={{
                                            background: "#fff",
                                            borderRadius: "16px",
                                            boxShadow:
                                                "0 4px 18px rgba(0,0,0,0.07)",
                                            border: "1px solid #f0eefc",
                                        }}
                                    >
                                        <h5 className="fw-bold mb-3">
                                            Resource Management
                                        </h5>

                                        <p className="text-muted">
                                            Check your resource booking
                                            requests and approved resources.
                                        </p>

                                        <Link
                                            to="/faculty/myRequests"
                                            className="btn btn-primary"
                                            style={{
                                                backgroundColor: "#7a6ad8",
                                                borderColor: "#7a6ad8",
                                                borderRadius: "20px",
                                            }}
                                        >
                                            View My Requests
                                        </Link>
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
