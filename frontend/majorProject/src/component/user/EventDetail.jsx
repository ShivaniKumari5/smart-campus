import { useState, useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { readAllEvent } from "../../services/EventServices";
import { readAllCompetition } from "../../services/CompetitionServices";
import { addCompReg, readRegByUser } from "../../services/CompRegistration";
import { getIsLogin, getRole, getUserId } from "../../services/AuthServices";

function EventDetail() {
    const nav = useNavigate();
    const { _id } = useParams(); // event id
    const [event, setEvent] = useState(null);
    const [comps, setComps] = useState([]);
    const [myRegs, setMyRegs] = useState({}); // competitionId -> status

    useEffect(() => {
        fetchData();
    }, [])

    const isStudent = getIsLogin() && getRole() === "student";

    const fetchData = async () => {
        try {
            const ev = await readAllEvent();
            setEvent(ev.data.data.find((el) => el._id === _id));
            const c = await readAllCompetition();
            setComps(c.data.data.filter((el) => (el.eventId?._id || el.eventId) === _id));
            // competitions this student has already registered for
            if (isStudent) {
                const r = await readRegByUser(getUserId());
                let map = {};
                r.data.data.forEach((el) => {
                    map[el.competitionId?._id] = el.status;
                });
                setMyRegs(map);
            }
        } catch (error) {
            console.log(error);
        }
    }

    // request goes to the teacher of that competition
    const register = async (competitionId) => {
        if (!isStudent) {
            toast.error("Please login as student to register");
            nav("/login");
            return;
        }
        try {
            const res = await addCompReg({ competitionId: competitionId, userId: getUserId() });
            if (res.data.success) {
                toast.success("Registered. Waiting for teacher approval");
                setMyRegs({ ...myRegs, [competitionId]: "pending" });
            } else {
                toast.error(res.data.message);
            }
        } catch (err) {
            toast.error(err.response?.data?.message || "Something went wrong");
        }
    }

    return (
        <>
            <div className="page-heading">
                <div className="container">
                    <div className="header-text">
                        <h2>{event?.title || "Event"}</h2>
                        <p>{event?.description}</p>
                    </div>
                </div>
            </div>

            <div className="contact-us section">
                <div className="container">
                    <Link to="/event" className="btn btn-outline-secondary mb-3">← Back to Events</Link>
                    <div className="row">
                        {comps.map((c) => (
                            <div className="col-lg-4 col-md-6 mb-4" key={c._id}>
                                <div className="event-card">
                                    <div className="event-card-body">
                                        <h4>{c.title}</h4>
                                        <p>{c.description}</p>
                                        <p className="event-meta">📍 {c.venue}</p>
                                        <p className="event-meta">📅 {c.competitionDate ? c.competitionDate.slice(0, 10) : ""}</p>
                                        <p className="event-meta">Register before: {c.registrationLastDate ? c.registrationLastDate.slice(0, 10) : ""}</p>
                                        {myRegs[c._id] ? (
                                            <button className="btn btn-secondary" disabled>Registered ({myRegs[c._id]})</button>
                                        ) : new Date(c.registrationLastDate) < new Date() ? (
                                            <button className="btn btn-secondary" disabled>Registration closed</button>
                                        ) : (
                                            <button className="orange-button" onClick={() => register(c._id)}>Register</button>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                        {comps.length === 0 && <p className="text-center">No competition added for this event yet.</p>}
                    </div>
                </div>
            </div>
        </>
    )
}
export default EventDetail;
