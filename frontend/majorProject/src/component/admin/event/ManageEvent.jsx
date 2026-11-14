import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { deleteEvent, readAllEvent } from "../../../services/EventServices";
import { toast } from "react-toastify";

function ManageEvent() {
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
    const eventDel = async (_id) => {

        console.log("Deleting event ID:", _id);

        const res = await deleteEvent(_id);

        console.log("Delete response:", res);

        if (res.data.success) {
            toast.success("Event deleted successfully");
            fetchData();
        } else {
            toast.error("Event not deleted");
        }




        // console.log(id);
        // // let res= await CategoryServices.deleteCate(id);
        // let res = await deleteEvent(id);
        // if(res == 1){
        //   toast.success("Item deleted");
        //   fetchData()
        // }
        // else{
        //   toast.error("Item not deleted");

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
                                <h2>Manage Event</h2>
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
                                                <th scope="col">Description</th>
                                                <th scope="col">Venue</th>
                                                <th scope="col">Date</th>
                                                <th scope="col">Start Time</th>
                                                <th scope="col">End Time</th>
                                                <th scope="col">Delete</th>
                                                <th scope="col">Edit</th>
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
                                                        <td>{el.description}</td>
                                                        <td>{el.venue}</td>
                                                        <td>{el.eventDate}</td>
                                                        <td>{el.startTime}</td>
                                                        <td>{el.endTime}</td>
                                                        <td><button onClick={(id) => {
                                                            eventDel(el._id);
                                                        }} className="btn btn-danger">Delete</button></td>

                                                        <td>
                                                            <Link
                                                                to={`/admin/updateEvent/${el._id}`}
                                                                className="btn btn-primary"
                                                            >
                                                                Update
                                                            </Link>
                                                        </td>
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
export default ManageEvent;