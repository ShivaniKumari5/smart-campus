import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import { deleteResource, readAllResource } from "../../../services/ResourceServices";

function ManageResource() {
    const [Data, setData] = useState([]);
    useEffect(() => {
        fetchData();
    }, [])

    const fetchData = async () => {
        try {
            const resourceData = await readAllResource();
            console.log("Resource Data:", resourceData.data.data);
            setData(resourceData.data.data);
        } catch (error) {
            console.error("Error fetching resources:", error);
        }

    }
    const resourceDel = async (_id) => {

        console.log("Deleting resource ID:", _id);

        const res = await deleteResource(_id);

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
                                <h2>Manage Resource</h2>
                            </div>
                        </div>

                        <div className="col-lg-12">
                            <div className="contact-us-content">
                                <div className="table-responsive">
                                    <table className="table">
                                        <thead>
                                            <tr>
                                                <th scope="col">Sr No.</th>
                                                <th scope="col">Resource Name</th>
                                                <th scope="col">Resource Type</th>
                                                <th scope="col">Location</th>
                                                <th scope="col">Capacity</th>
                                                <th scope="col">Description</th>
                                                <th scope="col">Availability</th>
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
                                                        <td>{el.name}</td>
                                                        <td>{el.type}</td>
                                                        <td>{el.location}</td>
                                                        <td>{el.capacity}</td>
                                                        <td>{el.description}</td>
                                                        <td>{el.availabilityStatus}</td>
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
                                                        No notice found.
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
export default ManageResource;