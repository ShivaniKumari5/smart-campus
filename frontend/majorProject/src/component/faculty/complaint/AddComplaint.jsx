
import { useState } from "react";
import { toast } from "react-toastify";
import { addComplaint } from "../../../services/ComplaintServices";

function AddComplaint() {
    const [title, setTitle] = useState("");
    const [category, setCategory] = useState("");
    const [description, setDescription] = useState("");

    // Get logged-in Faculty details
    // const user = JSON.parse(localStorage.getItem("user"));
    // const userId = user?._id;
    const userId = localStorage.getItem("uid");
    const handleChange = async (e) => {
        e.preventDefault();

        if (!userId) {
            toast.error("Please login first");
            return;
        }

        const data = {
            userId: userId,
            title: title,
            category: category,
            description: description,
            complaintStatus: "submitted"
        };

        try {
            const res = await addComplaint(data);

            if (res.data.success) {
                toast.success(res.data.message);

                setTitle("");
                setCategory("");
                setDescription("");
            } else {
                toast.error(res.data.message);
            }
        } catch (err) {
            console.log(err);
            toast.error(
                err.response?.data?.message || "Failed to submit complaint"
            );
        }
    };

    return (
        <>
            {/* PAGE HEADING */}
            <div className="page-heading">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-12">
                            <div className="header-text">
                                <h2>Faculty Complaints</h2>
                                <p>Submit your concerns to the college administration</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* ADD COMPLAINT FORM */}
            <div className="contact-us section" id="contact">
                <div className="container">
                    <div className="row">

                        <div className="col-lg-12 align-self-center">
                            <div className="section-heading">
                                <h2>Raise a Complaint</h2>
                                <p>
                                    Faculty members can submit complaints
                                    regarding academic matters, facilities
                                    and campus infrastructure.
                                </p>
                            </div>
                        </div>

                        <div className="col-lg-6">
                            <div className="contact-us-content">
                                <form
                                    id="contact-form"
                                    onSubmit={handleChange}
                                >
                                    <div className="row">

                                        {/* Complaint Title */}
                                        <div className="col-lg-12">
                                            <fieldset>
                                                <input
                                                    type="text"
                                                    name="title"
                                                    value={title}
                                                    placeholder="Enter Complaint Title..."
                                                    required
                                                    onChange={(e) =>
                                                        setTitle(e.target.value)
                                                    }
                                                />
                                            </fieldset>
                                        </div>

                                        {/* Complaint Category */}
                                        <div className="col-lg-12">
                                            <fieldset>
                                                <select
                                                    name="category"
                                                    className="form-select"
                                                    value={category}
                                                    required
                                                    onChange={(e) =>
                                                        setCategory(e.target.value)
                                                    }
                                                    style={{
                                                        width: "100%",
                                                        height: "50px",
                                                        borderRadius: "25px",
                                                        backgroundColor: "#f8f7ff",
                                                        border: "1.5px solid #c7bff0",
                                                        padding: "0 20px",
                                                        fontSize: "14px",
                                                        color: "#2b2b2b",
                                                        marginBottom: "30px",
                                                    }}
                                                >
                                                    <option value="" style={{ color: "#333" }}>
                                                        Select Complaint Category
                                                    </option>
                                                    <option value="facility" style={{ color: "#333" }}>
                                                        Facility
                                                    </option>
                                                    <option value="academic" style={{ color: "#333" }}>
                                                        Academic
                                                    </option>
                                                    <option value="infrastructure" style={{ color: "#333" }}>
                                                        Infrastructure
                                                    </option>
                                                    <option value="other" style={{ color: "#333" }}>
                                                        Other
                                                    </option>
                                                </select>
                                            </fieldset>
                                        </div>

                                        {/* Complaint Description */}
                                        <div className="col-lg-12">
                                            <fieldset>
                                                <textarea
                                                    name="description"
                                                    value={description}
                                                    placeholder="Describe your complaint in detail..."
                                                    rows="5"
                                                    required
                                                    onChange={(e) =>
                                                        setDescription(e.target.value)
                                                    }
                                                />
                                            </fieldset>
                                        </div>

                                        {/* Submit Button */}
                                        <div className="col-lg-12">
                                            <fieldset>
                                                <button
                                                    type="submit"
                                                    id="form-submit"
                                                    className="orange-button"
                                                >
                                                    Submit Complaint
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
    );
}

export default AddComplaint;
