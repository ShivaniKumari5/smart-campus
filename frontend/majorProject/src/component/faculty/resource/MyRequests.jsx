import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import { deleteBookingRes, readBookingByUser } from "../../../services/BookingResServices";
import { getUserId } from "../../../services/AuthServices";

function MyRequests() {
    const [Data, setData] = useState([]);
    useEffect(() => {
        fetchData();
    }, [])

    const fetchData = async () => {
        try {
            const res = await readBookingByUser(getUserId());
            setData(res.data.data);
        } catch (err) {
            console.log(err);
        }
    }

    // teacher can cancel a request which is still pending
    const cancelRequest = async (_id) => {
        const res = await deleteBookingRes(_id);
        if (res.data.success) {
            toast.success("Request cancelled");
            fetchData();
        } else {
            toast.error("Request not cancelled");
        }
    }

    return (
        <>
            <div className="page-heading">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-12">
                            <div className="header-text">
                                <h2>My Resource Requests</h2>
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
                                <Link to="/faculty/requestResource" className="btn btn-primary mb-3">+ New Request</Link>
                                <div className="table-responsive">
                                    <table className="table">
                                        <thead>
                                            <tr>
                                                <th>Sr No.</th>
                                                <th>Resource</th>
                                                <th>Purpose</th>
                                                <th>Date</th>
                                                <th>Time</th>
                                                <th>Status</th>
                                                <th>Cancel</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {Data.length > 0 ? (
                                                Data.map((el, index) => (
                                                    <tr key={el._id}>
                                                        <td>{index + 1}</td>
                                                        <td>{el.resourceId?.name || "N/A"}</td>
                                                        <td>{el.purpose}</td>
                                                        <td>{el.bookingDate ? el.bookingDate.slice(0, 10) : ""}</td>
                                                        <td>{el.startTime} - {el.endTime}</td>
                                                        <td>{el.bookingStatus}</td>
                                                        <td>
                                                            {el.bookingStatus === "pending" ? (
                                                                <button onClick={() => cancelRequest(el._id)} className="btn btn-danger">Cancel</button>
                                                            ) : (
                                                                "-"
                                                            )}
                                                        </td>
                                                    </tr>
                                                ))
                                            ) : (
                                                <tr>
                                                    <td colSpan="7" className="text-center">No request yet.</td>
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
export default MyRequests;
