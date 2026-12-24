import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { readAllResource } from "../../../services/ResourceServices";
import { addBookingRes } from "../../../services/BookingResServices";
import { readCompByFaculty } from "../../../services/CompetitionServices";
import { getUserId } from "../../../services/AuthServices";

function RequestResource() {
    const navigate = useNavigate();
    const [competition, setCompetition] = useState("");
    const [resourceId, setResourceId] = useState("");
    const [bookingDate, setBookingDate] = useState("");
    const [startTime, setStartTime] = useState("");
    const [endTime, setEndTime] = useState("");
    const [resources, setResources] = useState([]);
    const [comps, setComps] = useState([]);
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        fetchData();
    }, [])

    const fetchData = async () => {
        try {
            const r = await readAllResource();
            // only available resources can be requested
            setResources(r.data.data.filter((el) => el.availabilityStatus === "available"));
            const c = await readCompByFaculty(getUserId());
            setComps(c.data.data);
        } catch (error) {
            console.log(error);
        }
    }

    const handleChange = async (e) => {
        e.preventDefault();
        if (startTime >= endTime) {
            toast.error("End time must be greater than start time");
            return;
        }
        let data = {
            resourceId: resourceId,
            userId: getUserId(),
            bookingDate: bookingDate,
            purpose: "Competition: " + competition,
            startTime: startTime,
            endTime: endTime
        }
        setIsSubmitting(true);
        try {
            const res = await addBookingRes(data);
            if (res.data.success) {
                toast.success(res.data.message);
                navigate("/faculty/myRequests");
            } else {
                toast.error(res.data.message);
            }
        } catch (err) {
    console.log("FULL ERROR:", err);
    console.log("ERROR MESSAGE:", err.message);
    console.log("ERROR RESPONSE:", err.response);
    console.log("ERROR REQUEST:", err.request);

    toast.error(
        err.response?.data?.message ||
        err.message ||
        "Something went wrong"
    );
} finally {
            setIsSubmitting(false);
        }
    }

    return (
        <>
            <div className="page-heading">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-12">
                            <div className="header-text">
                                <h2>Request Resource</h2>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="contact-us section" id="contact">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-6">
                            <div className="contact-us-content">
                                <form onSubmit={handleChange}>
                                    <div className="row">
                                    <div className="col-lg-12">
                                        <fieldset>
                                            <select value={competition} onChange={(e) => setCompetition(e.target.value)} required>
                                                <option value="">Select my competition</option>
                                                {comps.map((el) => (
                                                    <option key={el._id} value={el.title}>{el.title}</option>
                                                ))}
                                            </select>
                                        </fieldset>
                                    </div>
                                    <div className="col-lg-12">
                                        <fieldset>
                                            <select value={resourceId} onChange={(e) => setResourceId(e.target.value)} required>
                                                <option value="">Select resource</option>
                                                {resources.map((el) => (
                                                    <option key={el._id} value={el._id}>{el.name} ({el.type})</option>
                                                ))}
                                            </select>
                                        </fieldset>
                                    </div>
                                    <div className="col-lg-12">
                                        <fieldset>
                                            <label>Date</label>
                                            <input type="date" value={bookingDate} placeholder="" required onChange={(e) => setBookingDate(e.target.value)} />
                                        </fieldset>
                                    </div>
                                    <div className="col-lg-12">
                                        <fieldset>
                                            <label>Start Time</label>
                                            <input type="time" value={startTime} placeholder="" required onChange={(e) => setStartTime(e.target.value)} />
                                        </fieldset>
                                    </div>
                                    <div className="col-lg-12">
                                        <fieldset>
                                            <label>End Time</label>
                                            <input type="time" value={endTime} placeholder="" required onChange={(e) => setEndTime(e.target.value)} />
                                        </fieldset>
                                    </div>
                                    <div className="col-lg-12">
                                        <fieldset>
                                            <button type="submit" disabled={isSubmitting}>
                                                {isSubmitting ? "Submitting..." : "Send Request"}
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
export default RequestResource;
