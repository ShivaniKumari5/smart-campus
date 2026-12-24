
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { readAllEvent } from "../../services/EventServices";
import { readAllCompetition } from "../../services/CompetitionServices";

// Get event ID whether populated object or plain ID
const getEventId = (c) => c.eventId?._id || c.eventId;

const images = ["event-01.jpg", "event-02.jpg", "event-03.jpg"];

function Events() {
    const [events, setEvents] = useState([]);
    const [comps, setComps] = useState([]);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const ev = await readAllEvent();
            setEvents(ev.data.data);

            const c = await readAllCompetition();
            setComps(c.data.data);
        } catch (error) {
            console.log(error);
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
                                <h2>Our Services</h2>
                                <p>Explore what we offer</p>

                                <h2>Events</h2>
                                <p>Click an event to see its competitions</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* EVENT LIST */}
            <div className="container event-list">
                <div className="row">
                    {events.map((ev, index) => (
                        <div
                            className="col-lg-4 col-md-6 mb-4"
                            key={ev._id}
                        >
                            <div className="event-card">
                                <img
                                    src={
                                        "/assets/images/" +
                                        images[index % images.length]
                                    }
                                    alt={ev.title}
                                />

                                <div className="event-card-body">
                                    <h4>{ev.title}</h4>

                                    <p className="event-meta">
                                        📅{" "}
                                        {ev.eventDate
                                            ? ev.eventDate.slice(0, 10)
                                            : ""}
                                        &nbsp; 📍 {ev.venue}
                                    </p>

                                    <p>{ev.description}</p>

                                    <p className="event-meta">
                                        {comps.filter(
                                            (c) =>
                                                getEventId(c) === ev._id
                                        ).length}{" "}
                                        competitions
                                    </p>

                                    <Link
                                        to={`/event/${ev._id}`}
                                        className="orange-button"
                                    >
                                        View Competitions
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}

                    {events.length === 0 && (
                        <p className="text-center">
                            No event added yet.
                        </p>
                    )}
                </div>
            </div>
        </>
    );
}

export default Events;
