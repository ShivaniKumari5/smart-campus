import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { addEvent } from "../../../services/EventServices";
import { readAllCompetition } from "../../../services/CompetitionServices";

function AddEvent() {
    const [competitions, setCompetitions] = useState([]);
    const [competitionId, setCompetitionId] = useState("");
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [venue, setVenue] = useState("");
    const [eventDate, setEventDate] = useState("");
    const [startTime, setStartTime] = useState("");
    const [endTime, setEndTime] = useState("");

    useEffect(() => {
        const fetchCompetitions = async () => {
            try {
                const res = await readAllCompetition();
                setCompetitions(res.data?.data || []);
            } catch (err) {
                console.error("Error fetching competitions:", err);
                toast.error("Unable to load competitions");
            }
        };
        fetchCompetitions();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (startTime >= endTime) {
            toast.error("End time must be greater than start time");
            return;
        }

        const data = {
            title,
            description,
            venue,
            eventDate,
            startTime,
            endTime,
            competitionId: competitionId || null,
        };

        try {
            const res = await addEvent(data);
            if (res.data.success) {
                toast.success(res.data.message);
                setCompetitionId("");
                setTitle("");
                setDescription("");
                setVenue("");
                setEventDate("");
                setStartTime("");
                setEndTime("");
            } else {
                toast.error(res.data.message);
            }
        } catch (err) {
            console.error(err);
            toast.error(err.response?.data?.message || "Failed to add event");
        }
    };

    return (
        <>
            <div className="page-heading">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-12">
                            <div className="header-text">
                                <h2>Faculty Portal</h2>
                                <p>Add a new event inside a competition</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="contact-us section" id="contact">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-12 align-self-center">
                            <div className="section-heading">
                                <h2>Add Event</h2>
                            </div>
                        </div>

                        <div className="col-lg-8">
                            <div className="contact-us-content">
                                <form id="contact-form" onSubmit={handleSubmit}>
                                    <div className="row">
                                        <div className="col-lg-12 mb-3">
                                            <label className="text-white mb-2 d-block">
                                                Belongs to Competition
                                            </label>
                                            <select
                                                className="form-select"
                                                value={competitionId}
                                                onChange={(e) => setCompetitionId(e.target.value)}
                                                style={{
                                                    borderRadius: "25px",
                                                    padding: "12px 20px",
                                                    backgroundColor: "#f8f7ff",
                                                    color: "#2b2b2b",
                                                    border: "1.5px solid #c7bff0",
                                                }}
                                            >
                                                <option value="" style={{ color: "#333" }}>
                                                    -- Select Competition (Optional / General Event) --
                                                </option>
                                                {competitions.map((comp) => (
                                                    <option
                                                        key={comp._id}
                                                        value={comp._id}
                                                        style={{ color: "#333" }}
                                                    >
                                                        {comp.title}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>

                                        <div className="col-lg-12">
                                            <fieldset>
                                                <input
                                                    type="text"
                                                    name="title"
                                                    value={title}
                                                    placeholder="Event Name..."
                                                    required
                                                    onChange={(e) => setTitle(e.target.value)}
                                                />
                                            </fieldset>
                                        </div>

                                        <div className="col-lg-12">
                                            <fieldset>
                                                <input
                                                    type="text"
                                                    name="description"
                                                    value={description}
                                                    placeholder="Event Description..."
                                                    required
                                                    onChange={(e) => setDescription(e.target.value)}
                                                />
                                            </fieldset>
                                        </div>

                                        <div className="col-lg-12">
                                            <fieldset>
                                                <input
                                                    type="text"
                                                    name="venue"
                                                    value={venue}
                                                    placeholder="Venue..."
                                                    required
                                                    onChange={(e) => setVenue(e.target.value)}
                                                />
                                            </fieldset>
                                        </div>

                                        <div className="col-lg-4">
                                            <fieldset>
                                                <label className="text-white mb-1 d-block">Event Date</label>
                                                <input
                                                    type="date"
                                                    name="eventDate"
                                                    value={eventDate}
                                                    required
                                                    onChange={(e) => setEventDate(e.target.value)}
                                                />
                                            </fieldset>
                                        </div>

                                        <div className="col-lg-4">
                                            <fieldset>
                                                <label className="text-white mb-1 d-block">Start Time</label>
                                                <input
                                                    type="time"
                                                    name="startTime"
                                                    value={startTime}
                                                    required
                                                    onChange={(e) => setStartTime(e.target.value)}
                                                />
                                            </fieldset>
                                        </div>

                                        <div className="col-lg-4">
                                            <fieldset>
                                                <label className="text-white mb-1 d-block">End Time</label>
                                                <input
                                                    type="time"
                                                    name="endTime"
                                                    value={endTime}
                                                    required
                                                    onChange={(e) => setEndTime(e.target.value)}
                                                />
                                            </fieldset>
                                        </div>

                                        <div className="col-lg-12 mt-3">
                                            <fieldset>
                                                <button type="submit" id="form-submit" className="orange-button">
                                                    Add Event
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

export default AddEvent;
