import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { addResource, deleteResource, readAllResource } from "../../../services/ResourceServices";

function ManageFacultyResources() {
    const [resources, setResources] = useState([]);
    const [name, setName] = useState("");
    const [type, setType] = useState("Equipment");
    const [location, setLocation] = useState("");
    const [totalQuantity, setTotalQuantity] = useState("");
    const [description, setDescription] = useState("");

    useEffect(() => {
        fetchResources();
    }, []);

    const fetchResources = async () => {
        try {
            const res = await readAllResource();
            setResources(res.data?.data || []);
        } catch (err) {
            console.error("Error fetching resources:", err);
            toast.error("Unable to load resources");
        }
    };

    const handleAddResource = async (e) => {
        e.preventDefault();
        const qty = Number(totalQuantity);
        if (!qty || qty < 1) {
            toast.error("Quantity must be at least 1");
            return;
        }

        const data = {
            name,
            type,
            location,
            capacity: qty,
            totalQuantity: qty,
            description: description || `${name} (${qty} units)`,
            availabilityStatus: "available",
        };

        try {
            const res = await addResource(data);
            if (res.data.success) {
                toast.success(res.data.message);
                setName("");
                setType("Equipment");
                setLocation("");
                setTotalQuantity("");
                setDescription("");
                fetchResources();
            } else {
                toast.error(res.data.message);
            }
        } catch (err) {
            console.error(err);
            toast.error(err.response?.data?.message || "Failed to add resource");
        }
    };

    const handleDelete = async (_id) => {
        try {
            const res = await deleteResource(_id);
            if (res.data.success) {
                toast.success("Resource deleted successfully");
                fetchResources();
            } else {
                toast.error(res.data.message || "Failed to delete resource");
            }
        } catch (err) {
            console.error(err);
            toast.error("Error deleting resource");
        }
    };

    return (
        <>
            <div className="page-heading">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-12">
                            <div className="header-text">
                                <h2>Resource Inventory</h2>
                                <p>Add and monitor available campus resources</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="contact-us section" id="contact">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-5 mb-4">
                            <div className="section-heading">
                                <h2>Add Resource</h2>
                            </div>
                            <div className="contact-us-content">
                                <form id="contact-form" onSubmit={handleAddResource}>
                                    <div className="row">
                                        <div className="col-lg-12">
                                            <fieldset>
                                                <input
                                                    type="text"
                                                    value={name}
                                                    placeholder="Resource Name (e.g. Chair, Mic, Projector)..."
                                                    required
                                                    onChange={(e) => setName(e.target.value)}
                                                />
                                            </fieldset>
                                        </div>
                                        <div className="col-lg-12 mb-3">
                                            <select
                                                className="form-select"
                                                value={type}
                                                onChange={(e) => setType(e.target.value)}
                                                style={{
                                                    borderRadius: "25px",
                                                    padding: "12px 20px",
                                                    backgroundColor: "#f8f7ff",
                                                    color: "#2b2b2b",
                                                    border: "1.5px solid #c7bff0",
                                                }}
                                            >
                                                <option value="Equipment" style={{ color: "#333" }}>Equipment</option>
                                                <option value="Furniture" style={{ color: "#333" }}>Furniture</option>
                                                <option value="Classroom" style={{ color: "#333" }}>Classroom</option>
                                                <option value="Lab" style={{ color: "#333" }}>Lab</option>
                                                <option value="Other" style={{ color: "#333" }}>Other</option>
                                            </select>
                                        </div>
                                        <div className="col-lg-12">
                                            <fieldset>
                                                <input
                                                    type="text"
                                                    value={location}
                                                    placeholder="Storage / Location (e.g. Store Room A)..."
                                                    required
                                                    onChange={(e) => setLocation(e.target.value)}
                                                />
                                            </fieldset>
                                        </div>
                                        <div className="col-lg-12">
                                            <fieldset>
                                                <input
                                                    type="number"
                                                    min="1"
                                                    value={totalQuantity}
                                                    placeholder="Total Quantity (e.g. 3)..."
                                                    required
                                                    style={{
                                                        width: "100%",
                                                        height: "50px",
                                                        borderRadius: "25px",
                                                        padding: "0 20px",
                                                        backgroundColor: "#f8f7ff",
                                                        color: "#2b2b2b",
                                                        border: "1.5px solid #c7bff0",
                                                        marginBottom: "30px",
                                                    }}
                                                    onChange={(e) => setTotalQuantity(e.target.value)}
                                                />
                                            </fieldset>
                                        </div>
                                        <div className="col-lg-12">
                                            <fieldset>
                                                <input
                                                    type="text"
                                                    value={description}
                                                    placeholder="Description (optional)..."
                                                    onChange={(e) => setDescription(e.target.value)}
                                                />
                                            </fieldset>
                                        </div>
                                        <div className="col-lg-12">
                                            <fieldset>
                                                <button type="submit" className="orange-button">
                                                    Add Resource
                                                </button>
                                            </fieldset>
                                        </div>
                                    </div>
                                </form>
                            </div>
                        </div>

                        <div className="col-lg-7">
                            <div className="section-heading">
                                <h2>Available Resources</h2>
                            </div>
                            <div className="contact-us-content">
                                <div className="table-responsive">
                                    <table className="table text-white">
                                        <thead>
                                            <tr>
                                                <th>Sr No.</th>
                                                <th>Name</th>
                                                <th>Type</th>
                                                <th>Location</th>
                                                <th>Total Qty</th>
                                                <th>Available</th>
                                                <th>In Use</th>
                                                <th>Status</th>
                                                <th>Action</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {resources.length > 0 ? (
                                                resources.map((el, index) => {
                                                    const total = el.totalQuantity > 0 ? el.totalQuantity : el.capacity || 0;
                                                    const avail = el.totalQuantity > 0 ? (el.availableQuantity ?? 0) : (el.availableQuantity || el.capacity || 0);
                                                    const inUse = Math.max(0, total - avail);
                                                    return (
                                                        <tr key={el._id}>
                                                            <td>{index + 1}</td>
                                                            <td>{el.name}</td>
                                                            <td>{el.type}</td>
                                                            <td>{el.location}</td>
                                                            <td>{total}</td>
                                                            <td>
                                                                <span className="badge bg-success">{avail}</span>
                                                            </td>
                                                            <td>
                                                                <span className="badge bg-warning text-dark">{inUse}</span>
                                                            </td>
                                                            <td>
                                                                <span className={`badge ${avail > 0 ? "bg-info text-dark" : "bg-danger"}`}>
                                                                    {avail > 0 ? "Available" : "Out of Stock"}
                                                                </span>
                                                            </td>
                                                            <td>
                                                                <button
                                                                    className="btn btn-sm btn-danger"
                                                                    onClick={() => handleDelete(el._id)}
                                                                >
                                                                    Delete
                                                                </button>
                                                            </td>
                                                        </tr>
                                                    );
                                                })
                                            ) : (
                                                <tr>
                                                    <td colSpan="9" className="text-center">
                                                        No resources found.
                                                    </td>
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
    );
}

export default ManageFacultyResources;
