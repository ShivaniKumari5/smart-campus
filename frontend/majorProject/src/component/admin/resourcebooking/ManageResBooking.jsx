import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import { deleteBookingRes, readAllBookingRes } from "../../../services/BookingResServices";

function ManageResBooking() {
    const [Data, setData] = useState([]);
    useEffect(() => {
        fetchData();
    }, [])

    // const fetchData = async () => {
    //     try {
    //         const resourceData = await readAllResource();
    //         console.log("Resource Data:", resourceData.data.data);
    //         setData(resourceData.data.data);
    //     } catch (error) {
    //         console.error("Error fetching resources:", error);
    //     }

    // }

    const fetchData = async()=>{
        try{
            
            const resBookData = await readAllBookingRes();
            console.log(resBookData.data.data);
            
            setData(resBookData.data.data);

        }catch(err){
            console.log(err);
            
        }
    }
    const resourceDel = async (_id) => {

        console.log("Deleting resource ID:", _id);

        const res = await deleteBookingRes(_id);

        console.log("Delete response:", res);

        if (res.data.success) {
            toast.success("Resource deleted successfully");
            fetchData();
        } else {
            toast.error("Resource not deleted");
        }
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
                                <h2>Manage Resource Booking</h2>
                            </div>
                        </div>

                        <div className="col-lg-12">
                            <div className="contact-us-content">
                                <div className="table-responsive">
                                    <table className="table">
                                        <thead>
                                            <tr>
                                                <th scope="col">Sr No.</th>
                                                <th scope="col">Resource name</th>
                                                <th scope="col">User name</th>
                                                <th scope="col">Purpose</th>
                                                <th scope="col">Booking date</th>
                                                <th scope="col">Booking Status</th>
                                                <th scope="col">Approved By</th>
                                                <th scope="col">Start Time</th>
                                                <th scope="col">End Time</th>
                                                <th scope="col">Delete</th>
                                                <th scope="col">Update</th>
                                            </tr>
                                        </thead>
                                       
                                        
            
                                        <tbody className="text-white">
                                            {Data.length > 0 ? (
                                                Data.map((el, index) => (
                                                    <tr key={el._id}>
                                                        <td>{index + 1}</td>
                                                        <td>{el.resourceId?.name || "N/A"}</td>
                                                        <td>{el.userId?.name || "N/A"}</td>
                                                        <td>{el.purpose}</td>
                                                        <td>
    {el.bookingDate
        ? new Date(el.bookingDate).toLocaleDateString()
        : ""}
</td>
                                                        <td>{el.bookingStatus}</td>
                                                        <td>{el.approvedBy}</td>
                                                        <td>{el.startTime}</td>
                                                        <td>{el.endTime}</td>
                                                        <td><button onClick={(id) => {
                                                            resourceDel(el._id);
                                                        }} className="btn btn-danger">Delete</button></td>

                                                        <td>
                                                            <Link
                                                                to={`/admin/updateResource/${el._id}`}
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
                                                        No resource booking found.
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
export default ManageResBooking;