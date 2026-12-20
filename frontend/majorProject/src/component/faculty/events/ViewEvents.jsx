import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { readAllEvent } from "../../../services/EventServices";
import { toast } from "react-toastify";

function ViewEvents() {
    const [Data, setData] = useState([]);
    useEffect(() => {
        fetchData();
    }, [])

    // const fetchData = async () => {
    //     try {
    //         const eventData = await readAllEvent();
    //         console.log("Event Data:", eventData.data.data);
    //         setData(eventData.data.data);
    //     } catch (error) {
    //         console.error("Error fetching events:", error);
    //     }

    // }

    const fetchData = async () => {
        try {
            const eventData = await readAllEvent();

            console.log("Complete API Response:", eventData);
            console.log("Response Data:", eventData.data);

            setData(eventData.data.data || []);

        } catch (error) {
            console.error("Error fetching events:", error);
            toast.error("Unable to fetch events");
        }
    };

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
                        <div className="col-lg-12 d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2">
                            <div className="section-heading mb-0">
                                {/* <h6>Contact Us</h6> */}
                                <h2>View Event</h2>
                            </div>
                            <div className="d-flex gap-2">
                                <Link to="/faculty/addEvent" className="btn btn-primary">
                                    + Add Event
                                </Link>
                                <Link to="/faculty/resourceAllocation" className="btn btn-outline-primary">
                                    Assign Resources
                                </Link>
                            </div>
                        </div>

                        <div className="col-lg-12">
                            <div className="contact-us-content">
                                <div className="table-responsive">
                                    <table className="table">
                                        <thead>
                                            <tr>
                                                <th scope="col">Sr No.</th>
                                                <th scope="col">Event Name</th>
                                                <th scope="col">Competition</th>
                                                <th scope="col">Description</th>
                                                <th scope="col">Venue</th>
                                                <th scope="col">Date</th>
                                                <th scope="col">Start Time</th>
                                                <th scope="col">End Time</th>

                                            </tr>
                                        </thead>
                                        {/* <tbody>
                                {
                                    Data.map((el, index) => {
                                        
                                            <tr>
                                                <th scope="row">{index + 1}</th>
                                                <td>{el.title}</td>
                                                <td>{el.description}</td>
                                                <td>{el.venue}</td>
                                                <td>{el.eventDate}</td>
                                                <td>{el.startTime}</td>
                                                <td>{el.endTime}</td>

                                                <td><button onClick={(id)=>{
            cateDelete(el.id);
          }}  className="btn btn-danger">Delete</button></td>
          
                                                <td><Link to={"/admin/updateEvent/" + el.id} className="btn btn-primary">Update</Link></td>

                                            </tr>
                                        
                                    })
                                }



                            </tbody> */}
                                        <tbody className="text-white">
                                            {Data.length > 0 ? (
                                                Data.map((el, index) => (
                                                    <tr key={el._id}>
                                                        <td>{index + 1}</td>
                                                        <td>{el.title}</td>
                                                        <td>{el.competitionId?.title || "General Event"}</td>
                                                        <td>{el.description}</td>
                                                        <td>{el.venue}</td>
                                                        <td>{el.eventDate ? new Date(el.eventDate).toLocaleDateString() : ""}</td>
                                                        <td>{el.startTime}</td>
                                                        <td>{el.endTime}</td>

                                                    </tr>
                                                ))
                                            ) : (
                                                <tr>
                                                    <td colSpan="8" className="text-center">
                                                        No events found.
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
    )


}
export default ViewEvents;