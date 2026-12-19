import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { readCompByFaculty } from "../../services/CompetitionServices";
import { readRegByComp } from "../../services/CompRegistration";
import { readBookingByUser } from "../../services/BookingResServices";
import { getUserId } from "../../services/AuthServices";

function FacultyDashboard() {
    const [count, setCount] = useState({ comps: 0, students: 0, pending: 0, results: 0, requests: 0, approved: 0 });

    useEffect(() => {
        fetchData();
    }, [])

    // simple counts for the cards
    const fetchData = async () => {
        try {
            const c = await readCompByFaculty(getUserId());
            let students = 0, pending = 0, results = 0;
            for (const comp of c.data.data) {
                const r = await readRegByComp(comp._id);
                students += r.data.data.length;
                pending += r.data.data.filter((el) => el.status === "pending").length;
                results += r.data.data.filter((el) => el.position).length;
            }
            const b = await readBookingByUser(getUserId());
            setCount({
                comps: c.data.data.length,
                students: students,
                pending: pending,
                results: results,
                requests: b.data.data.length,
                approved: b.data.data.filter((el) => el.bookingStatus === "approved").length
            });
        } catch (error) {
            console.log(error);
        }
    }

    const cards = [
        { title: "My Competitions", value: count.comps, icon: "🏆", to: "/faculty/viewCompetition" },
        { title: "Registered Students", value: count.students, icon: "🎓", to: "/faculty/viewCompetition" },
        { title: "Pending Approvals", value: count.pending, icon: "⏳", to: "/faculty/viewCompetition" },
        { title: "Results Declared", value: count.results, icon: "🥇", to: "/faculty/viewCompetition" },
        { title: "Resource Requests", value: count.requests, icon: "📦", to: "/faculty/myRequests" },
        { title: "Approved Resources", value: count.approved, icon: "✅", to: "/faculty/myRequests" },
    ];

    return (
        <>
            <div className="page-heading">
                <div className="container">
                    <div className="header-text">
                        <h2>Welcome, {localStorage.getItem("name")}</h2>
                        <p>Manage your competitions, students and resources</p>
                    </div>
                </div>
            </div>
            <div className="home-features">
                <div className="container">
                    <div className="row">
                        {cards.map((el) => (
                            <div className="col-lg-4 col-md-6 mb-4" key={el.title}>
                                <Link to={el.to} style={{ textDecoration: "none" }}>
                                    <div className="feature-card">
                                        <div className="icon">{el.icon}</div>
                                        <h4>{el.title}</h4>
                                        <h2>{el.value}</h2>
                                    </div>
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </>
    )
}
export default FacultyDashboard;
