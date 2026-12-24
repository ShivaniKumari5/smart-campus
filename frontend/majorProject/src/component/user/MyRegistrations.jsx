import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { readRegByUser } from "../../services/CompRegistration";
import { getUserId } from "../../services/AuthServices";

function MyRegistrations() {
    const nav = useNavigate();

    // not logged in or wrong user type -> go to login
    useEffect(() => {
        const token = localStorage.getItem("token");
        const role = localStorage.getItem("role");
        if (!token || (role !== "student")) {
            nav("/login");
        }
    }, [])

    const [Data, setData] = useState([]);
    useEffect(() => {
        fetchData();
    }, [])

    const fetchData = async () => {
        try {
            const res = await readRegByUser(getUserId());
            setData(res.data.data);
        } catch (error) {
            console.log("Error fetching registrations:", error);
        }
    }

    // text shown in Result column
    const resultText = (position) => {
        if (position === "1") return "1st Position";
        if (position === "2") return "2nd Position";
        if (position === "3") return "3rd Position";
        if (position === "participant") return "Participated";
        return "Pending";
    }

    return (
        <>
            <div className="page-heading">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-12">
                            <div className="header-text">
                                <h2>My Registrations</h2>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="contact-us section" id="contact">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-12">
                            <div className="contact-us-content">
                                <div className="table-responsive">
                                    <table className="table">
                                        <thead>
                                            <tr>
                                                <th>Sr No.</th>
                                                <th>Event</th>
                                                <th>Competition</th>
                                                <th>Status</th>
                                                <th>Result</th>
                                                <th>Certificate</th>
                                            </tr>
                                        </thead>
                                        <tbody className="text-white">
                                            {Data.length > 0 ? (
                                                Data.map((el, index) => (
                                                    <tr key={el._id}>
                                                        <td>{index + 1}</td>
                                                        <td>{el.eventId?.title}</td>
                                                        <td>{el.competitionId?.title}</td>
                                                        <td>{el.status}</td>
                                                        <td>{resultText(el.position)}</td>
                                                        <td>
                                                            {el.position ? (
                                                                <Link to={`/certificate/${el._id}`} className="btn btn-success">View Certificate</Link>
                                                            ) : (
                                                                "-"
                                                            )}
                                                        </td>
                                                    </tr>
                                                ))
                                            ) : (
                                                <tr>
                                                    <td colSpan="6" className="text-center">You have not registered for any competition.</td>
                                                </tr>
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
export default MyRegistrations;
