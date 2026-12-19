import { useState, useEffect } from "react";
import { readAllReg } from "../../../services/CompRegistration";

function ManageCompRegistration() {
    const [Data, setData] = useState([]);
    useEffect(() => {
        fetchData();
    }, [])

    const fetchData = async () => {
        try {
            const res = await readAllReg();
            setData(res.data.data);
        } catch (error) {
            console.log("Error fetching registrations:", error);
        }
    }

    const regDel = async (_id) => {
        const res = await deleteReg(_id);
        if (res.data.success) {
            toast.success("Registration deleted successfully");
            fetchData();
        } else {
            toast.error("Registration not deleted");
        }
    }

    return (
        <>
            <div className="page-heading">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-12">
                            <div className="header-text">
                                <h2>Registrations</h2>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="contact-us section" id="contact">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-12">
                            <div className="contact-us-content">
                                <div className="table-responsive">
                                    <table className="table">
                                        <thead>
                                            <tr>
                                                <th>Sr No.</th>
                                                <th>Student</th>
                                                <th>Competition</th>
                                                <th>Status</th>
                                                <th>Position</th>
                                                <th>Teacher</th>
                                            </tr>
                                        </thead>
                                        <tbody className="text-white">
                                            {Data.length > 0 ? (
                                                Data.map((el, index) => (
                                                    <tr key={el._id}>
                                                        <td>{index + 1}</td>
                                                        <td>{el.userId?.name || "N/A"}</td>
                                                        <td>{el.competitionId?.title || "N/A"}</td>
                                                        <td>{el.status}</td>
                                                        <td>{el.position ? (el.position === "participant" ? "Participant" : el.position) : "-"}</td>
                                                        <td>{el.competitionId?.facultyId?.name || "Not assigned"}</td>
                                                    </tr>
                                                ))
                                            ) : (
                                                <tr>
                                                    <td colSpan="6" className="text-center">No registration found.</td>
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
export default ManageCompRegistration;
