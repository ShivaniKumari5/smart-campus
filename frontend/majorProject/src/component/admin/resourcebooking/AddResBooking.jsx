
import { useState } from "react";
import { toast } from "react-toastify";
import { addBookingRes } from "../../../services/BookingResServices";

function AddResBooking() {

    const [resourceId, setResId] = useState("");
    const [userId, setUserId] = useState("");
    const [bookingDate, setBookingDate] = useState("");
    const [purpose, setPurpose] = useState("");
    const [startTime, setStartTime] = useState("");
    const [endTime, setEndTime] = useState("");

    const handleChange = async (e) => {
        e.preventDefault();

        if (startTime >= endTime) {
            toast.error("End time must be greater than start time");
            return;
        }

        const data = {
            resourceId,
            userId,
            bookingDate,
            purpose,
            startTime,
            endTime
        };

        try {
            const res = await addBookingRes(data);

            if (res.data.success) {
                toast.success(res.data.message);

                setResId("");
                setUserId("");
                setBookingDate("");
                setPurpose("");
                setStartTime("");
                setEndTime("");
            } else {
                toast.error(res.data.message);
            }

        } catch (err) {
            console.log("Booking Error:", err.response?.data || err);
            toast.error(
                err.response?.data?.message || "Booking failed"
            );
        }
    };

    return (
        <>
            <div className="page-heading">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-12">
                            <div className="header-text">
                                <h2>Our Services</h2>
                                <p>Explore what we offer</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="contact-us section" id="contact">
                <div className="container">
                    <div className="row">

                        <div className="col-lg-12">
                            <div className="section-heading">
                                <h2>Add Resource Booking</h2>
                            </div>
                        </div>

                        <div className="col-lg-6">
                            <div className="contact-us-content">

                                <form onSubmit={handleChange}>
                                    <div className="row">

                                        <div className="col-lg-12">
                                            <fieldset>
                                                <input
                                                    type="text"
                                                    placeholder="Enter resource ID"
                                                    value={resourceId}
                                                    required
                                                    onChange={(e) =>
                                                        setResId(e.target.value)
                                                    }
                                                />
                                            </fieldset>
                                        </div>

                                        <div className="col-lg-12">
                                            <fieldset>
                                                <input
                                                    type="text"
                                                    placeholder="Enter user ID"
                                                    value={userId}
                                                    required
                                                    onChange={(e) =>
                                                        setUserId(e.target.value)
                                                    }
                                                />
                                            </fieldset>
                                        </div>

                                        <div className="col-lg-12">
                                            <fieldset>
                                                <input
                                                    type="date"
                                                    value={bookingDate}
                                                    required
                                                    onChange={(e) =>
                                                        setBookingDate(e.target.value)
                                                    }
                                                />
                                            </fieldset>
                                        </div>

                                        <div className="col-lg-12">
                                            <fieldset>
                                                <input
                                                    type="text"
                                                    placeholder="Enter booking purpose"
                                                    value={purpose}
                                                    required
                                                    onChange={(e) =>
                                                        setPurpose(e.target.value)
                                                    }
                                                />
                                            </fieldset>
                                        </div>

                                        <div className="col-lg-12">
                                            <fieldset>
                                                <label>Start Time</label>
                                                <input
                                                    type="time"
                                                    value={startTime}
                                                    required
                                                    onChange={(e) =>
                                                        setStartTime(e.target.value)
                                                    }
                                                />
                                            </fieldset>
                                        </div>

                                        <div className="col-lg-12">
                                            <fieldset>
                                                <label>End Time</label>
                                                <input
                                                    type="time"
                                                    value={endTime}
                                                    required
                                                    onChange={(e) =>
                                                        setEndTime(e.target.value)
                                                    }
                                                />
                                            </fieldset>
                                        </div>

                                        <div className="col-lg-12">
                                            <fieldset>
                                                <button
                                                    type="submit"
                                                    className="orange-button"
                                                >
                                                    Add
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

export default AddResBooking;
