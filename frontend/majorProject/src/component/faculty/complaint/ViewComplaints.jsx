import { useState, useEffect } from "react";
import { readComplaintByFaculty } from "../../../services/ComplaintServices";
import { getUserId } from "../../../services/AuthServices";

function ViewComplaints() {
    const [Data, setData] = useState([]);
    useEffect(() => {
        fetchData();
    }, [])

    // complaints assigned to this teacher by admin (view only)
    const fetchData = async () => {
        try {
            const res = await readComplaintByFaculty(getUserId());
            setData(res.data.data);
        } catch (error) {
            console.log(error);
        }
    }

    return (
        <>
            <div className="page-heading">
                <div className="container">
                    <div className="header-text">
                        <h2>Complaints</h2>
                    </div>
                </div>
            </div>

            <div className="contact-us section">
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
                                                <th>Complaint</th>
                                                <th>Category</th>
                                                <th>Description</th>
                                                <th>Status</th>
                                                <th>Admin Remarks</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {Data.length > 0 ? (
                                                Data.map((el, index) => (
                                                    <tr key={el._id}>
                                                        <td>{index + 1}</td>
                                                        <td>{el.userId?.name || "N/A"}</td>
                                                        <td>{el.title}</td>
                                                        <td>{el.category}</td>
                                                        <td>{el.description}</td>
                                                        <td>{el.complaintStatus}</td>
                                                        <td>{el.adminRemarks || "-"}</td>
                                                    </tr>
                                                ))
                                            ) : (
                                                <tr>
                                                    <td colSpan="7" className="text-center">No complaint assigned to you.</td>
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
export default ViewComplaints;
