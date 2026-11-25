import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import { deleteReg, readAllReg } from "../../../services/CompRegistration";

function ManageComRegistration() {
    const [Data, setData] = useState([]);
    useEffect(() => {
        fetchData();
    }, [])

    const fetchData = async () => {
        try {
            const regData = await readAllReg();
            console.log("Competition Data:", regData.data.data);
            setData(regData.data.data);
        } catch (error) {
            console.log("Error fetching Registration:", error);
        }

    }
    const registrationDel = async (_id) => {

        console.log("Deleting compalint ID:", _id);

        const res = await deleteReg(_id);

        console.log("Delete response:", res);

        if (res.data.success) {
            toast.success("Competition Registration deleted successfully");
            fetchData();
        } else {
            toast.error("Competition registration not deleted");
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
                                <h2>Manage Competition  Registration</h2>
                            </div>
                        </div>

                        <div className="col-lg-12">
                            <div className="contact-us-content">
                                <div className="table-responsive">
                                    <table className="table">
                                        <thead>
                                            <tr>
                                                <th scope="col">Sr No.</th>
                                                <th scope="col">Event Id</th>
                                                <th scope="col">Title</th>

                                                <th scope="col">Description</th>
                                                <th scope="col">venue </th>
                                                <th scope="col">Competition Date</th>
                                                                                            
                                                <th scope="col">Delete</th>
                                                <th scope="col">Edit</th>
                                            </tr>
                                        </thead>
                              

                                        <tbody className="text-white">
                                            {Data.length > 0 ? (
                                                Data.map((el, index) => (
                                                    <tr key={el._id}>
                                                        <td>{index + 1}</td>
                                                        <td>{el.eventId?.title ||"N/A"}</td>
                                                        <td>{el.title}</td>
                                                        <td>{el.description}</td>
                                                        <td>{el.venue}</td>
                                                        <td>{el.competitionDate}</td>
                                                        
                                                        <td><button onClick={(id) => {
                                                            competitionDel(el._id);
                                                        }} className="btn btn-danger">Delete</button></td>

                                                         {/* <td>
                                                            <Link
                                                                to={`/admin/updateComp/${el._id}`}
                                                                className="btn btn-primary"
                                                            >
                                                                Update
                                                            </Link>
                                                        </td> */}
                                                    </tr>
                                                ))
                                            ) : (
                                                <tr>
                                                    <td colSpan="8" className="text-center">
                                                        No competition found.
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
export default ManageComRegistration;