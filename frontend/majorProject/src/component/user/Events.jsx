import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { readAllEvent } from "../../services/EventServices";

function Events() {
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);

    const eventImages = [
        "/assets/images/event-01.jpg",
        "/assets/images/event-02.jpg",
        "/assets/images/event-03.jpg",
    ];

    useEffect(() => {
        fetchEvents();
    }, []);

    const fetchEvents = async () => {
        setLoading(true);
        try {
            const res = await readAllEvent();
            setEvents(res.data?.data || []);
        } catch (err) {
            console.error("Error fetching events:", err);
            toast.error("Unable to load events");
        } finally {
            setLoading(false);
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
                                <h2>Campus Events</h2>
                                <p>Explore upcoming events and competitions</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="section events" id="events">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-12 text-center">
                            <div className="section-heading">
                                <h6>Schedule</h6>
                                <h2>Upcoming Events</h2>
                            </div>
                        </div>

                        {loading ? (
                            <div className="col-12 text-center py-5">
                                <h5>Loading events...</h5>
                            </div>
                        ) : events.length > 0 ? (
                            events.map((el, index) => (
                                <div className="col-lg-12 col-md-6" key={el._id}>
                                    <div className="item">
                                        <div className="row">
                                            <div className="col-lg-3">
                                                <div className="image">
                                                    <img
                                                        src={eventImages[index % eventImages.length]}
                                                        alt={el.title}
                                                    />
                                                </div>
                                            </div>
                                            <div className="col-lg-9">
                                                <ul>
                                                    <li>
                                                        <span className="category">
                                                            {el.competitionId?.title || "Campus Event"}
                                                        </span>
                                                        <h4>{el.title}</h4>
                                                        {el.description && (
                                                            <p className="text-muted mb-0 mt-1" style={{ fontSize: "13px" }}>
                                                                {el.description}
                                                            </p>
                                                        )}
                                                    </li>
                                                    <li>
                                                        <span>Date:</span>
                                                        <h6>
                                                            {el.eventDate
                                                                ? new Date(el.eventDate).toLocaleDateString()
                                                                : "TBA"}
                                                        </h6>
                                                    </li>
                                                    <li>
                                                        <span>Time:</span>
                                                        <h6>
                                                            {el.startTime && el.endTime
                                                                ? `${el.startTime} - ${el.endTime}`
                                                                : "TBA"}
                                                        </h6>
                                                    </li>
                                                    <li>
                                                        <span>Venue:</span>
                                                        <h6>{el.venue || "TBA"}</h6>
                                                    </li>
                                                </ul>
                                                <Link to="/register" title="Register to participate">
                                                    <i className="fa fa-angle-right" />
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="col-12 text-center py-5">
                                <h5>No upcoming events found.</h5>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </>
    );
}

export default Events;
