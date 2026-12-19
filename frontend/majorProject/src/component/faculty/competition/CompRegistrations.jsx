import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { getUserId } from "../../../services/AuthServices";
import { readRegByComp, changeRegStatus, declareResult } from "../../../services/CompRegistration";

function CompRegistrations() {
    const { _id } = useParams(); // competition id
    const [Data, setData] = useState([]);
    useEffect(() => {
        fetchData();
    }, [])

    const fetchData = async () => {
        try {
            const res = await readRegByComp(_id);
            setData(res.data.data);
        } catch (error) {
            console.log("Error fetching registrations:", error);
        }
    }

    // approve or reject a student
    const changeStatus = async (regId, status) => {
        const res = await changeRegStatus(regId, status, getUserId());
        if (res.data.success) {
            toast.success(res.data.message);
            fetchData();
        } else {
            toast.error(res.data.message);
        }
    }

    // save position 1 / 2 / 3 / participant
    const saveResult = async (regId, position) => {
        if (!position) {
            return;
        }
        const res = await declareResult(regId, position, getUserId());
        if (res.data.success) {
            toast.success(res.data.message);
            fetchData();
        } else {
            toast.error(res.data.message);
        }
    }

    return (
        <>
            <div className="page-heading">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-12">
                            <div className="header-text">
                                <h2>Students & Result</h2>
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
                                                <th>Student</th>
                                                <th>Email</th>
                                                <th>Status</th>
                                                <th>Approve / Reject</th>
                                                <th>Result</th>
                                            </tr>
                                        </thead>
                                        <tbody className="text-white">
                                            {Data.length > 0 ? (
                                                Data.map((el, index) => (
                                                    <tr key={el._id}>
                                                        <td>{index + 1}</td>
                                                        <td>{el.userId?.name || "N/A"}</td>
                                                        <td>{el.userId?.email || "N/A"}</td>
                                                        <td>{el.status}</td>
                                                        <td>
                                                            <button onClick={() => changeStatus(el._id, "approved")} className="btn btn-success">Approve</button>{" "}
                                                            <button onClick={() => changeStatus(el._id, "rejected")} className="btn btn-danger">Reject</button>
                                                        </td>
                                                        <td>
                                                            {el.status === "approved" ? (
                                                                <select value={el.position} onChange={(e) => saveResult(el._id, e.target.value)}>
                                                                    <option value="">Select result</option>
                                                                    <option value="1">1st</option>
                                                                    <option value="2">2nd</option>
                                                                    <option value="3">3rd</option>
                                                                    <option value="participant">Participant</option>
                                                                </select>
                                                            ) : (
                                                                "-"
                                                            )}
                                                        </td>
                                                    </tr>
                                                ))
                                            ) : (
                                                <tr>
                                                    <td colSpan="6" className="text-center">No student registered yet.</td>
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
export default CompRegistrations;
