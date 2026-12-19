import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import { addComplaint, readComplaintByUser } from "../../services/ComplaintServices";
import { getUserId } from "../../services/AuthServices";

function Complaint() {
    const nav = useNavigate();

    // not logged in or wrong user type -> go to login
    useEffect(() => {
        const token = localStorage.getItem("token");
        const role = localStorage.getItem("role");
        if (!token || (role !== "student")) {
            nav("/login");
        }
    }, [])

    const [title, setTitle] = useState("");
    const [category, setCategory] = useState("");
    const [description, setDescription] = useState("");
    const [Data, setData] = useState([]);
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        fetchData();
    }, [])

    // my old complaints with status
    const fetchData = async () => {
        try {
            const res = await readComplaintByUser(getUserId());
            setData(res.data.data);
        } catch (error) {
            console.log(error);
        }
    }

    const handleChange = async (e) => {
        e.preventDefault();
        let data = { userId: getUserId(), title, category, description, complaintStatus: "submitted" };
        setIsSubmitting(true);
        try {
            const res = await addComplaint(data);
            if (res.data.success) {
                toast.success(res.data.message);
                setTitle("");
                setCategory("");
                setDescription("");
                fetchData();
            } else {
                toast.error(res.data.message);
            }
        } catch (err) {
            toast.error(err.response?.data?.message || "Complaint not submitted");
        } finally {
            setIsSubmitting(false);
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
                        <div className="col-lg-5 mb-4">
                            <div className="contact-us-content">
                                <h4>New Complaint</h4>
                                <form onSubmit={handleChange}>
                                    <div className="row">
                                <div className="col-lg-12">
                                    <fieldset>
                                        <input type="text" value={title} placeholder="Complaint title" required onChange={(e) => setTitle(e.target.value)} />
                                    </fieldset>
                                </div>
                                <div className="col-lg-12">
                                    <fieldset>
                                        <select value={category} onChange={(e) => setCategory(e.target.value)} required>
                                            <option value="">Select category</option>
                                            <option value="facility">Facility</option>
                                            <option value="academic">Academic</option>
                                            <option value="infrastructure">Infrastructure</option>
                                            <option value="other">Other</option>
                                        </select>
                                    </fieldset>
                                </div>
                                <div className="col-lg-12">
                                    <fieldset>
                                        <textarea value={description} placeholder="Describe your complaint" required onChange={(e) => setDescription(e.target.value)} />
                                    </fieldset>
                                </div>
                                <div className="col-lg-12">
                                    <fieldset>
                                        <button type="submit" disabled={isSubmitting}>
                                            {isSubmitting ? "Submitting..." : "Submit Complaint"}
                                        </button>
                                    </fieldset>
                                </div>
                                    </div>
                                </form>
                            </div>
                        </div>
                        <div className="col-lg-7 mb-4">
                            <div className="contact-us-content">
                                <h4>My Complaints</h4>
                                <div className="table-responsive">
                                    <table className="table">
                                        <thead>
                                            <tr>
                                                <th>Title</th>
                                                <th>Category</th>
                                                <th>Status</th>
                                                <th>Admin Remarks</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {Data.length > 0 ? (
                                                Data.map((el) => (
                                                    <tr key={el._id}>
                                                        <td>{el.title}</td>
                                                        <td>{el.category}</td>
                                                        <td>{el.complaintStatus}</td>
                                                        <td>{el.adminRemarks || "-"}</td>
                                                    </tr>
                                                ))
                                            ) : (
                                                <tr>
                                                    <td colSpan="4" className="text-center">No complaint yet.</td>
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
export default Complaint;
