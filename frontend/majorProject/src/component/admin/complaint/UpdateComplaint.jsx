import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import { useNavigate, useParams } from "react-router-dom";
import { readComplaintById, updateComp } from "../../../services/ComplaintServices";
import { readAllUser } from "../../../services/UserServices";

function UpdateComplaint() {
    const navigate = useNavigate();
    const { _id } = useParams();
    const [complaint, setComplaint] = useState({});
    const [complaintStatus, setComplaintStatus] = useState("submitted");
    const [adminRemarks, setAdminRemarks] = useState("");
    const [resolutionDetails, setResolutionDetails] = useState("");
    const [assignedTo, setAssignedTo] = useState("");
    const [faculty, setFaculty] = useState([]);
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        loadData();
    }, [])

    // old values + teachers for the dropdown
    const loadData = async () => {
        try {
            const res = await readComplaintById(_id);
            const c = res.data.data;
            setComplaint(c);
            setComplaintStatus(c.complaintStatus);
            setAdminRemarks(c.adminRemarks || "");
            setResolutionDetails(c.resolutionDetails || "");
            setAssignedTo(c.assignedTo || "");
            const us = await readAllUser();
            setFaculty(us.data.data.filter((u) => u.role === "faculty"));
        } catch (error) {
            console.log(error);
        }
    }

    const handleChange = async (e) => {
        e.preventDefault();
        let data = { _id, complaintStatus, adminRemarks, resolutionDetails, assignedTo };
        setIsSubmitting(true);
        try {
            const res = await updateComp(data);
            if (res.data.success) {
                toast.success(res.data.message);
                navigate("/admin/manageComp");
            } else {
                toast.error(res.data.message);
            }
        } catch (err) {
            toast.error(err.response?.data?.message || "Complaint not updated");
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <>
            <div className="page-heading">
                <div className="container">
                    <div className="header-text">
                        <h2>Update Complaint</h2>
                    </div>
                </div>
            </div>

            <div className="contact-us section">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-6">
                            <div className="contact-us-content">
                                <form onSubmit={handleChange}>
                                    <div className="row">
                                <div className="col-lg-12">
                                    <fieldset>
                                        <p><b>{complaint.title}</b> ({complaint.category})<br />{complaint.description}</p>
                                    </fieldset>
                                </div>
                                <div className="col-lg-12">
                                    <fieldset>
                                        <label>Status</label>
                                    <select value={complaintStatus} onChange={(e) => setComplaintStatus(e.target.value)} required>
                                            <option value="submitted">Submitted</option>
                                            <option value="in progress">In Progress</option>
                                            <option value="resolved">Resolved</option>
                                            <option value="rejected">Rejected</option>
                                        </select>
                                    </fieldset>
                                </div>
                                <div className="col-lg-12">
                                    <fieldset>
                                        <label>Assign to teacher (teacher can view this complaint)</label>
                                    <select value={assignedTo} onChange={(e) => setAssignedTo(e.target.value)}>
                                            <option value="">Not assigned</option>
                                            {faculty.map((el) => (
                                                <option key={el._id} value={el._id}>{el.name}</option>
                                            ))}
                                        </select>
                                    </fieldset>
                                </div>
                                <div className="col-lg-12">
                                    <fieldset>
                                        <label>Admin remarks</label>
                                    <input type="text" value={adminRemarks} placeholder="Admin remarks" onChange={(e) => setAdminRemarks(e.target.value)} />
                                    </fieldset>
                                </div>
                                <div className="col-lg-12">
                                    <fieldset>
                                        <label>Resolution details</label>
                                    <input type="text" value={resolutionDetails} placeholder="How was it resolved?" onChange={(e) => setResolutionDetails(e.target.value)} />
                                    </fieldset>
                                </div>
                                <div className="col-lg-12">
                                    <fieldset>
                                        <button type="submit" disabled={isSubmitting}>
                                            {isSubmitting ? "Submitting..." : "Update Complaint"}
                                        </button>
                                    </fieldset>
                                </div>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
export default UpdateComplaint;
