import { useState } from "react"
import { toast } from "react-toastify";
import { updateEvent } from "../../../services/EventServices";
import { useParams } from "react-router-dom";


function UpdateEvent() {
    const [title, setTitle] = useState();
    const [description, setDescription] = useState();
    const [venue, setVenue] = useState();
    const [eventDate, setEventDate] = useState();
    const [startTime, setStartTime] = useState();
    const [endTime, setEndTime] = useState();

    const { _id } = useParams();

    const handleChange = async (e) => {
        
        e.preventDefault();
        let data={
            _id: _id,
            title:title,
            description:description,
            venue:venue,
            eventDate:eventDate,
            startTime:startTime,
            endTime:endTime

        }

       await updateEvent(data).then((res)=>{
        console.log(data);
        if(res.data.success){
                toast.success(res.data.message);
              }
              else{
                toast.error(res.data.message);
              }
        
       }).catch((err)=>{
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
                                <h2>Update Event</h2>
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
                                                    name="title"
                                                    value={title}
                                                    id="title"
                                                    placeholder="Your Event Name..."
                                                    required=""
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
                                                    id="description"
                                                    placeholder="Your Event description..."
                                                    required=""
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
                                                    id="venue"
                                                    placeholder="Enter venue..."
                                                    required=""
                                                    onChange={(e) => setVenue(e.target.value)}

                                                />
                                            </fieldset>
                                        </div>

                                        <div className="col-lg-12">
                                            <fieldset>
                                                <input
                                                    type="date"
                                                    name="eventDate"
                                                    value={eventDate}
                                                    id="eventDate"
                                                    placeholder="Enter Date..."
                                                    required=""
                                                    onChange={(e) => setEventDate(e.target.value)}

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
                                                    placeholder="Enter start time of event ..."
                                                    required=""
                                                    onChange={(e) => setStartTime(e.target.value)}
                                                    style={{ appearance: "none" }}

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
                                                    placeholder="Enter end time of event..."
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
                                                    Update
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
export default UpdateEvent