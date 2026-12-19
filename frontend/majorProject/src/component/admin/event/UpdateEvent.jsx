import { useState, useEffect } from "react"
import { toast } from "react-toastify";
import { useNavigate, useParams } from "react-router-dom";
import { readEventById, updateEvent } from "../../../services/EventServices";

function UpdateEvent() {
    const navigate = useNavigate();
    const { _id } = useParams();
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [venue, setVenue] = useState("");
    const [eventDate, setEventDate] = useState("");
    const [startTime, setStartTime] = useState("");
    const [endTime, setEndTime] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        loadEvent();
    }, [])

    // fill the form with old values
    const loadEvent = async () => {
        try {
            const res = await readEventById(_id);
            const ev = res.data.data;
            setTitle(ev.title);
            setDescription(ev.description);
            setVenue(ev.venue);
            setEventDate(ev.eventDate ? ev.eventDate.slice(0, 10) : "");
            setStartTime(ev.startTime);
            setEndTime(ev.endTime);
        } catch (error) {
            console.log(error);
        }
    }

    const handleChange = async (e) => {
        e.preventDefault();
        let data = { _id, title, description, venue, eventDate, startTime, endTime };
        setIsSubmitting(true);
        try {
            const res = await updateEvent(data);
            if (res.data.success) {
                toast.success(res.data.message);
                navigate("/admin/manageEvent");
            } else {
                toast.error(res.data.message);
            }
        } catch (err) {
            console.log(err);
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
                                <h2>Update Event</h2>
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
                                            <input type="text" value={title} placeholder="Event title" required onChange={(e) => setTitle(e.target.value)} />
                                        </fieldset>
                                    </div>
                                    <div className="col-lg-12">
                                        <fieldset>
                                            <input type="text" value={description} placeholder="Description" required onChange={(e) => setDescription(e.target.value)} />
                                        </fieldset>
                                    </div>
                                    <div className="col-lg-12">
                                        <fieldset>
                                            <input type="text" value={venue} placeholder="Venue" required onChange={(e) => setVenue(e.target.value)} />
                                        </fieldset>
                                    </div>
                                    <div className="col-lg-12">
                                        <fieldset>
                                            <label>Event Date</label>
                                            <input type="date" value={eventDate} placeholder="" required onChange={(e) => setEventDate(e.target.value)} />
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
                                                {isSubmitting ? "Submitting..." : "Update"}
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
export default UpdateEvent;
