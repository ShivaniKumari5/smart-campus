import { useState } from "react"
import { toast } from "react-toastify";
import { addBookingRes } from "../../../services/BookingResources";


function AddResBooking() {
    const [resourceId, setResId] = useState();
    const [bookingDate, setBookingDate] = useState();
    const [purpose, setPurpose] = useState();
    const [startTime, setStartTime] = useState();
    const [endTime, setEndTime] = useState();


    const handleChange = async (e) => {
        e.preventDefault();
        let data = {
            resourceId: resourceId,
            bookingDate: bookingDate,
            purpose: purpose,
            startTime: startTime,
            endTime: endTime,

        }

        await addBookingRes(data).then((res) => {
            console.log(data);
            if (res.data.success) {
                toast.success(res.data.message);
            }
            else {
                toast.error(res.data.message);
            }

        }).catch((err) => {
            console.log(err);

        })

    }

    return (
        <>

            {/* ADD THIS PAGE HEADING BLOCK */}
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
            {/* END OF PAGE HEADING */}

            <div className="contact-us section" id="contact">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-12  align-self-center">
                            <div className="section-heading">
                                {/* <h6>Contact Us</h6> */}
                                <h2>Add Resource Booking</h2>
                            </div>
                        </div>

                        <div className="col-lg-6">
                            <div className="contact-us-content">
                                <form id="contact-form" action="" method="post" onSubmit={handleChange}>
                                    <div className="row">
                                        <div className="col-lg-12">
                                            <fieldset>
                                                <input
                                                    type="text"
                                                    name="resourceId"
                                                    value={resourceId}
                                                    id="resourceId"
                                                    placeholder="Write resource id..."
                                                    required=""
                                                    onChange={(e) => setResId(e.target.value)}

                                                />
                                            </fieldset>
                                        </div>
                                        <div className="col-lg-12">
                                            <fieldset>
                                                <input
                                                    type="Date"
                                                    name="bookingDate"
                                                    value={bookingDate}
                                                    id="bookingDate"
                                                    placeholder="Enter resource Booking date..."
                                                    required=""
                                                    onChange={(e) => setBookingDate(e.target.value)}

                                                />
                                            </fieldset>
                                        </div>
                                        <div className="col-lg-12">
                                            <fieldset>
                                                <input
                                                    type="text"
                                                    name="purpose"
                                                    value={purpose}
                                                    id="purpose"
                                                    placeholder="Write purpose of booking resource..."
                                                    required=""
                                                    onChange={(e)=>setPurpose(e.target.value)}

                                                />
                                            </fieldset>
                                        </div>


                                        <div className="col-lg-12">
                                            <fieldset>

                                                <input
                                                    type="time"
                                                    name="startTime"
                                                    value={startTime}
                                                    id="startTime"
                                                    placeholder="Enter start time of booking resource ..."
                                                    required=""
                                                    onChange={(e) => setStartTime(e.target.value)}

                                                />
                                            </fieldset>
                                        </div>
                                        <div className="col-lg-12">
                                            <fieldset>
                                                <input
                                                    type="time"
                                                    name="endTime"
                                                    value={endTime}
                                                    id="endTime"
                                                    placeholder="Enter end time of booking resource..."
                                                    required=""
                                                    onChange={(e) => setEndTime(e.target.value)}

                                                />
                                               

                                            </fieldset>
                                        </div>
                                        
                                        <div className="col-lg-12">
                                            <fieldset>
                                                <button
                                                    type="submit"
                                                    id="form-submit"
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
    )

}
export default AddResBooking