import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { readAllEvent } from "../../../services/EventServices";
import { readAllResource } from "../../../services/ResourceServices";
import {
    assignResourceToEvent,
    markResourceReturn,
    readAllBookingRes,
} from "../../../services/BookingResServices";
import { getUserId } from "../../../services/AuthServices";

function ResourceAllocation() {
    const [events, setEvents] = useState([]);
    const [resources, setResources] = useState([]);
    const [allocations, setAllocations] = useState([]);
    const [filterStatus, setFilterStatus] = useState("all");

    const [eventId, setEventId] = useState("");
    const [resourceId, setResourceId] = useState("");
    const [quantity, setQuantity] = useState(1);
    const [purpose, setPurpose] = useState("");

    useEffect(() => {
        fetchAllData();
    }, []);

    const fetchAllData = async () => {
        try {
            const [eventRes, resourceRes, bookingRes] = await Promise.all([
                readAllEvent(),
                readAllResource(),
                readAllBookingRes(),
            ]);
            setEvents(eventRes.data?.data || []);
            setResources(resourceRes.data?.data || []);
            setAllocations(bookingRes.data?.data || []);
        } catch (err) {
            console.error("Error loading allocation data:", err);
            toast.error("Unable to load events, resources, or allocations");
        }
    };

    const selectedResource = resources.find((r) => r._id === resourceId);
    const selectedAvailable = selectedResource
        ? selectedResource.totalQuantity > 0
            ? selectedResource.availableQuantity ?? 0
            : selectedResource.capacity || 0
        : 0;

    const handleAssign = async (e) => {
        e.preventDefault();
        const qty = Number(quantity);
        if (!eventId || !resourceId) {
            toast.error("Please select both an Event and a Resource");
            return;
        }
        if (!qty || qty < 1) {
            toast.error("Quantity must be at least 1");
            return;
        }
        if (qty > selectedAvailable) {
            toast.error(`Only ${selectedAvailable} unit(s) available`);
            return;
        }

        try {
            const res = await assignResourceToEvent({
                eventId,
                resourceId,
                userId: getUserId() || null,
                quantity: qty,
                purpose,
            });
            if (res.data.success) {
                toast.success(res.data.message);
                setEventId("");
                setResourceId("");
                setQuantity(1);
                setPurpose("");
                fetchAllData();
            } else {
                toast.error(res.data.message);
            }
        } catch (err) {
            console.error(err);
            toast.error(err.response?.data?.message || "Failed to assign resource");
        }
    };

    const handleReturnAction = async (bookingId, status) => {
        let remarks = "";
        if (status === "not_returned") {
            const input = window.prompt("Optional remark (e.g. Damaged / Missing):", "");
            if (input === null) return;
            remarks = input;
        }

        try {
            const res = await markResourceReturn({
                _id: bookingId,
                returnStatus: status,
                returnRemarks: remarks,
            });
            if (res.data.success) {
                toast.success(res.data.message);
                fetchAllData();
            } else {
                toast.error(res.data.message);
            }
        } catch (err) {
            console.error(err);
            toast.error(err.response?.data?.message || "Failed to update return status");
        }
    };

    const filteredAllocations = allocations.filter((item) => {
        if (filterStatus === "all") return true;
        return (item.returnStatus || "assigned") === filterStatus;
    });

    const getStatusBadge = (status) => {
        if (status === "returned") return <span className="badge bg-success">Returned</span>;
        if (status === "not_returned") return <span className="badge bg-danger">Not Returned</span>;
        return <span className="badge bg-warning text-dark">Assigned</span>;
    };

    const fieldStyle = {
        width: "100%",
        height: "48px",
        borderRadius: "25px",
        padding: "0 20px",
        backgroundColor: "#f8f7ff",
        color: "#2b2b2b",
        border: "1.5px solid #c7bff0",
        outline: "none",
        fontSize: "14px",
        marginBottom: "0",
    };

    return (
        <>
            <style>{`
                .res-alloc-form input::placeholder {
                    color: #6c6885 !important;
                }
                .res-alloc-form select:focus,
                .res-alloc-form input:focus {
                    border-color: #7a6ad8 !important;
                    box-shadow: 0 0 0 3px rgba(122, 106, 216, 0.18) !important;
                }
                .res-alloc-form select option {
                    color: #333;
                    background-color: #fff;
                }
            `}</style>

            <div className="page-heading">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-12">
                            <div className="header-text">
                                <h2>Event Resource Allocation</h2>
                                <p>Assign resources to events and track returns after the event ends</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="contact-us section" id="contact">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-12 mb-5">
                            <div className="section-heading">
                                <h2>Assign Resource to Event</h2>
                            </div>
                            <div className="contact-us-content res-alloc-form">
                                <form onSubmit={handleAssign}>
                                    <div className="row g-3 align-items-end">
                                        <div className="col-lg-5 col-md-6">
                                            <label className="text-white mb-2 d-block fw-semibold">
                                                Select Event
                                            </label>
                                            <select
                                                className="form-select"
                                                value={eventId}
                                                required
                                                onChange={(e) => setEventId(e.target.value)}
                                                style={fieldStyle}
                                            >
                                                <option value="">-- Choose Event --</option>
                                                {events.map((ev) => (
                                                    <option key={ev._id} value={ev._id}>
                                                        {ev.title}
                                                        {ev.competitionId?.title ? ` (${ev.competitionId.title})` : ""}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>

                                        <div className="col-lg-5 col-md-6">
                                            <label className="text-white mb-2 d-block fw-semibold">
                                                Select Resource
                                            </label>
                                            <select
                                                className="form-select"
                                                value={resourceId}
                                                required
                                                onChange={(e) => setResourceId(e.target.value)}
                                                style={fieldStyle}
                                            >
                                                <option value="">-- Choose Resource --</option>
                                                {resources.map((res) => {
                                                    const total = res.totalQuantity > 0 ? res.totalQuantity : res.capacity || 0;
                                                    const avail = res.totalQuantity > 0 ? res.availableQuantity ?? 0 : res.capacity || 0;
                                                    return (
                                                        <option
                                                            key={res._id}
                                                            value={res._id}
                                                            disabled={avail <= 0}
                                                        >
                                                            {res.name} — Available: {avail} / {total}
                                                        </option>
                                                    );
                                                })}
                                            </select>
                                        </div>

                                        <div className="col-lg-2 col-md-12">
                                            <label className="text-white mb-2 d-block fw-semibold">
                                                Quantity {selectedResource ? `(Max ${selectedAvailable})` : ""}
                                            </label>
                                            <input
                                                type="number"
                                                min="1"
                                                max={selectedAvailable || 1}
                                                value={quantity}
                                                required
                                                style={fieldStyle}
                                                onChange={(e) => setQuantity(e.target.value)}
                                            />
                                        </div>

                                        <div className="col-lg-9 col-md-8">
                                            <label className="text-white mb-2 d-block fw-semibold">
                                                Purpose / Notes (Optional)
                                            </label>
                                            <input
                                                type="text"
                                                placeholder="e.g., Seating arrangement for judges..."
                                                value={purpose}
                                                style={fieldStyle}
                                                onChange={(e) => setPurpose(e.target.value)}
                                            />
                                        </div>

                                        <div className="col-lg-3 col-md-4">
                                            <button
                                                type="submit"
                                                className="btn w-100"
                                                style={{
                                                    height: "48px",
                                                    borderRadius: "25px",
                                                    backgroundColor: "#7a6ad8",
                                                    color: "#fff",
                                                    fontWeight: 600,
                                                    border: "none",
                                                }}
                                            >
                                                Assign Resource
                                            </button>
                                        </div>
                                    </div>
                                </form>
                            </div>
                        </div>

                        <div className="col-lg-12">
                            <div className="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2">
                                <div className="section-heading mb-0">
                                    <h2>Assigned Resources & Return Tracking</h2>
                                </div>
                                <div className="d-flex gap-2 flex-wrap">
                                    {[
                                        { key: "all", label: "All" },
                                        { key: "assigned", label: "Assigned (Pending)" },
                                        { key: "returned", label: "Returned" },
                                        { key: "not_returned", label: "Not Returned" },
                                    ].map((st) => (
                                        <button
                                            key={st.key}
                                            type="button"
                                            className={`btn btn-sm ${
                                                filterStatus === st.key
                                                    ? "btn-primary fw-semibold"
                                                    : "btn-outline-primary"
                                            }`}
                                            style={
                                                filterStatus === st.key
                                                    ? { backgroundColor: "#7a6ad8", borderColor: "#7a6ad8" }
                                                    : { color: "#7a6ad8", borderColor: "#7a6ad8" }
                                            }
                                            onClick={() => setFilterStatus(st.key)}
                                        >
                                            {st.label}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="contact-us-content">
                                <div className="table-responsive">
                                    <table className="table text-white align-middle">
                                        <thead>
                                            <tr>
                                                <th>Sr No.</th>
                                                <th>Event</th>
                                                <th>Resource</th>
                                                <th>Qty</th>
                                                <th>Event Date</th>
                                                <th>Return Status</th>
                                                <th>Remarks</th>
                                                <th>Mark After Event</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {filteredAllocations.length > 0 ? (
                                                filteredAllocations.map((el, index) => (
                                                    <tr key={el._id}>
                                                        <td>{index + 1}</td>
                                                        <td>{el.eventId?.title || el.purpose || "N/A"}</td>
                                                        <td>{el.resourceId?.name || "N/A"}</td>
                                                        <td>
                                                            <span className="badge bg-light text-dark">
                                                                {el.quantity || 1}
                                                            </span>
                                                        </td>
                                                        <td>
                                                            {el.bookingDate
                                                                ? new Date(el.bookingDate).toLocaleDateString()
                                                                : "-"}
                                                        </td>
                                                        <td>{getStatusBadge(el.returnStatus)}</td>
                                                        <td>{el.returnRemarks || "-"}</td>
                                                        <td>
                                                            <div className="d-flex gap-2">
                                                                <button
                                                                    type="button"
                                                                    className="btn btn-sm btn-success"
                                                                    disabled={el.returnStatus === "returned"}
                                                                    onClick={() =>
                                                                        handleReturnAction(el._id, "returned")
                                                                    }
                                                                >
                                                                    Returned
                                                                </button>
                                                                <button
                                                                    type="button"
                                                                    className="btn btn-sm btn-danger"
                                                                    disabled={el.returnStatus === "not_returned"}
                                                                    onClick={() =>
                                                                        handleReturnAction(el._id, "not_returned")
                                                                    }
                                                                >
                                                                    Not Returned
                                                                </button>
                                                            </div>
                                                        </td>
                                                    </tr>
                                                ))
                                            ) : (
                                                <tr>
                                                    <td colSpan="8" className="text-center py-4">
                                                        No resource assignments found.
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

export default ResourceAllocation;
