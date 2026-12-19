import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import { changeBookingStatus, readAllBookingRes } from "../../../services/BookingResServices";
import { getUserId } from "../../../services/AuthServices";

function ManageResBooking() {
    const [Data, setData] = useState([]);
    useEffect(() => {
        fetchData();
    }, [])

    const fetchData = async () => {
        try {
            const res = await readAllBookingRes();
            setData(res.data.data);
        } catch (err) {
            console.log(err);
        }
    }

    // approve / reject / complete a request
    const changeStatus = async (_id, status) => {
        try {
            const res = await changeBookingStatus(_id, status, getUserId());
            if (res.data.success) {
                toast.success(res.data.message);
                fetchData();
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
                    <div className="row">
                        <div className="col-lg-12">
                            <div className="header-text">
                                <h2>Resource Requests</h2>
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
                                                <th>Resource</th>
                                                <th>Requested By</th>
                                                <th>Purpose</th>
                                                <th>Date</th>
                                                <th>Time</th>
                                                <th>Status</th>
                                                <th>Action</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {Data.length > 0 ? (
                                                Data.map((el, index) => (
                                                    <tr key={el._id}>
                                                        <td>{index + 1}</td>
                                                        <td>{el.resourceId?.name || "N/A"}</td>
                                                        <td>{el.userId?.name || "N/A"}</td>
                                                        <td>{el.purpose}</td>
                                                        <td>{el.bookingDate ? el.bookingDate.slice(0, 10) : ""}</td>
                                                        <td>{el.startTime} - {el.endTime}</td>
                                                        <td>{el.bookingStatus}</td>
                                                        <td>
                                                            {el.bookingStatus === "pending" && (
                                                                <>
                                                                    <button onClick={() => changeStatus(el._id, "approved")} className="btn btn-success">Approve</button>{" "}
                                                                    <button onClick={() => changeStatus(el._id, "rejected")} className="btn btn-danger">Reject</button>
                                                                </>
                                                            )}
                                                            {el.bookingStatus === "approved" && (
                                                                <button onClick={() => changeStatus(el._id, "completed")} className="btn btn-primary">Mark Completed</button>
                                                            )}
                                                        </td>
                                                    </tr>
                                                ))
                                            ) : (
                                                <tr>
                                                    <td colSpan="8" className="text-center">No resource request found.</td>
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
export default ManageResBooking;
