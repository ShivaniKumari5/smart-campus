import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { addCompetition } from "../../../services/CompetitionServices";
import { readAllEvent } from "../../../services/EventServices";
import { readAllUser } from "../../../services/UserServices";
import { getUserId } from "../../../services/AuthServices";

function AddCompetition() {
    const navigate = useNavigate();
    const [eventId, setEventId] = useState("");
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [venue, setVenue] = useState("");
    const [competitionDate, setCompetitionDate] = useState("");
    const [registrationLastDate, setRegistrationLastDate] = useState("");
    const [facultyId, setFacultyId] = useState("");
    const [events, setEvents] = useState([]);
    const [faculty, setFaculty] = useState([]);
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        loadDropdowns();
    }, [])

    // events and faculty for the dropdowns
    const loadDropdowns = async () => {
        try {
            const ev = await readAllEvent();
            setEvents(ev.data.data);
            const us = await readAllUser();
            setFaculty(us.data.data.filter((u) => u.role === "faculty"));
        } catch (error) {
            console.log(error);
        }
    }

    const handleChange = async (e) => {
        e.preventDefault();
        let data = {

            eventId: eventId,
            title: title,
            description: description,
            venue: venue,
            competitionDate: competitionDate,
            registrationLastDate: registrationLastDate,
            facultyId: facultyId,
            createdBy: getUserId()
        }
        setIsSubmitting(true);
        try {
            const res = await addCompetition(data);
            if (res.data.success) {
                toast.success(res.data.message);
                setEventId("");
                setTitle("");
                setDescription("");
                setVenue("");
                setCompetitionDate("");
                setRegistrationLastDate("");
                setFacultyId("");
                navigate("/admin/manageCompetition");
            } else {
                toast.error(res.data.message);
            }
        } catch (err) {
            toast.error(err.response?.data?.message || "Something went wrong");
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
                                <h2>Add Competition</h2>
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
                                            <select value={eventId} onChange={(e) => {
                                                const selectedEvent = events.find((event) => event._id === e.target.value);
                                                setEventId(e.target.value);
                                                setCompetitionDate(selectedEvent?.eventDate?.slice(0, 10) || "");
                                            }} required>
                                                <option value="">Select Event</option>
                                                {events.map((el) => (
                                                    <option key={el._id} value={el._id}>{el.title}</option>
                                                ))}
                                            </select>
                                        </fieldset>
                                    </div>
                                    <div className="col-lg-12">
                                        <fieldset>
                                            <input type="text" value={title} placeholder="Competition name (e.g. Painting)" required onChange={(e) => setTitle(e.target.value)} />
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
                                            <label>Competition Date</label>
                                            <input type="date" value={competitionDate} required onChange={(e) => setCompetitionDate(e.target.value)} />
                                        </fieldset>
                                    </div>
                                    <div className="col-lg-12">
                                        <fieldset>
                                            <label>Last Date to Register</label>
                                            <input type="date" value={registrationLastDate} required onChange={(e) => setRegistrationLastDate(e.target.value)} />
                                        </fieldset>
                                    </div>
                                    <div className="col-lg-12">
                                        <fieldset>
                                            <select value={facultyId} onChange={(e) => setFacultyId(e.target.value)} required>
                                                <option value="">Assign Teacher</option>
                                                {faculty.map((el) => (
                                                    <option key={el._id} value={el._id}>{el.name}</option>
                                                ))}
                                            </select>
                                        </fieldset>
                                    </div>
                                    <div className="col-lg-12">
                                        <fieldset>
                                            <button type="submit" className="orange-button" disabled={isSubmitting}>
                                                {isSubmitting ? "Submitting..." : "Add"}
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
export default AddCompetition;
