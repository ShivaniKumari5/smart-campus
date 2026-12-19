import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { readAllNotice } from "../../services/NoticeServices";
import { getRole } from "../../services/AuthServices";

// same page for student and faculty: each one sees only notices meant for them
function Notices() {
    const nav = useNavigate();

    // not logged in or wrong user type -> go to login
    useEffect(() => {
        const token = localStorage.getItem("token");
        const role = localStorage.getItem("role");
        if (!token || (role !== "student" && role !== "faculty")) {
            nav("/login");
        }
    }, [])

    const [Data, setData] = useState([]);

    useEffect(() => {
        fetchData();
    }, [])

    const fetchData = async () => {
        try {
            const res = await readAllNotice();
            const today = new Date().toISOString().slice(0, 10);
            const role = getRole(); // student or faculty
            const list = res.data.data
                // target audience: all or my role
                .filter((el) => el.targetAudience === "all" || el.targetAudience === role)
                // already published and not expired
                .filter((el) => !el.publishDate || el.publishDate.slice(0, 10) <= today)
                .filter((el) => !el.expiryDate || el.expiryDate.slice(0, 10) >= today)
                .sort((a, b) => (b.publishDate || "").localeCompare(a.publishDate || ""));
            setData(list);
        } catch (error) {
            console.log(error);
        }
    }

    return (
        <>
            <div className="page-heading">
                <div className="container">
                    <div className="header-text">
                        <h2>Notices</h2>
                        <p>Latest announcements for you</p>
                    </div>
                </div>
            </div>

            <div className="container event-list">
                <div className="row">
                    {Data.map((el) => (
                        <div className="col-lg-6 mb-4" key={el._id}>
                            <div className="event-card">
                                <div className="event-card-body">
                                    <span className="notice-type">{el.noticeType}</span>
                                    <h4>{el.title}</h4>
                                    <p>{el.content}</p>
                                    <p className="event-meta">
                                        📅 {el.publishDate ? el.publishDate.slice(0, 10) : ""}
                                        {el.expiryDate ? " (till " + el.expiryDate.slice(0, 10) + ")" : ""}
                                        &nbsp; ✍️ {el.createdBy?.name || "Admin"}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                    {Data.length === 0 && <p className="text-center">No notice for you right now.</p>}
                </div>
            </div>
        </>
    )
}
export default Notices;
