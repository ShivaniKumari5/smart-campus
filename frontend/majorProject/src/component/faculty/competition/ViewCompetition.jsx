import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { readCompByFaculty } from "../../../services/CompetitionServices";
import { getUserId } from "../../../services/AuthServices";

function ViewCompetition() {
    const [Data, setData] = useState([]);
    useEffect(() => {
        fetchData();
    }, [])

    // only the competitions assigned to this teacher
    const fetchData = async () => {
        try {
            const res = await readCompByFaculty(getUserId());
            setData(res.data.data);
        } catch (error) {
            console.log("Error fetching competitions:", error);
        }
    }

    return (
        <>
            <div className="page-heading">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-12">
                            <div className="header-text">
                                <h2>My Competitions</h2>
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
                                                <th>Venue</th>
                                                <th>Date</th>
                                                <th>Manage</th>
                                            </tr>
                                        </thead>
                                        <tbody className="text-white">
                                            {Data.length > 0 ? (
                                                Data.map((el, index) => (
                                                    <tr key={el._id}>
                                                        <td>{index + 1}</td>
                                                        <td>{el.eventId?.title || "N/A"}</td>
                                                        <td>{el.title}</td>
                                                        <td>{el.venue}</td>
                                                        <td>{el.competitionDate ? el.competitionDate.slice(0, 10) : ""}</td>
                                                        <td>
                                                            <Link to={`/faculty/registrations/${el._id}`} className="btn btn-primary">Students &amp; Result</Link>
                                                        </td>
                                                    </tr>
                                                ))
                                            ) : (
                                                <tr>
                                                    <td colSpan="6" className="text-center">No competition assigned to you.</td>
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
export default ViewCompetition;
