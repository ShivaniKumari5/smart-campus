import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import { deleteCompetition, readAllCompetition } from "../../../services/CompetitionServices";

function ManageCompetition() {
    const [Data, setData] = useState([]);
    useEffect(() => {
        fetchData();
    }, [])

    const fetchData = async () => {
        try {
            const compData = await readAllCompetition();
            console.log("Competition Data:", compData.data.data);
            setData(compData.data.data);
        } catch (error) {
            console.log("Error fetching Competition:", error);
        }

    }
    const competitionDel = async (_id) => {

        console.log("Deleting compalint ID:", _id);

        const res = await deleteCompetition(_id);

        console.log("Delete response:", res);

        if (res.data.success) {
            toast.success("Competition deleted successfully");
            fetchData();
        } else {
            toast.error("Competition not deleted");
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
                                <h2>Manage Competition</h2>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* END OF PAGE HEADING */}
            <div className="contact-us section" id="contact">
                <div className="container">
                    <div className="row">

                        <div className="col-lg-12">
                            <div className="contact-us-content">
                                <div className="table-responsive">
                                    <table className="table">
                                        <thead>
                                            <tr>
                                                <th scope="col">Sr No.</th>
                                                <th scope="col">Event</th>
                                                <th scope="col">Title</th>

                                                <th scope="col">Description</th>
                                                <th scope="col">venue </th>
                                                <th scope="col">Competition Date</th>
                                                <th scope="col">Teacher</th>
                                                                                            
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
                                                        <td>{el.competitionDate ? el.competitionDate.slice(0, 10) : ""}</td>
                                                        <td>{el.facultyId?.name || "Not assigned"}</td>
                                                        
                                                        <td><button onClick={(id) => {
                                                            competitionDel(el._id);
                                                        }} className="btn btn-danger">Delete</button></td>

                                                         <td>
                                                            <Link to={`/admin/updateCompetition/${el._id}`} className="btn btn-primary">Edit</Link>
                                                        </td>
                                                    </tr>
                                                ))
                                            ) : (
                                                <tr>
                                                    <td colSpan="9" className="text-center">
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
export default ManageCompetition;