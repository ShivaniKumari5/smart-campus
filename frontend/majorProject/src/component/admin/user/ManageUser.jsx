import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import { deleteUser, readAllUser } from "../../../services/userServices";

function ManageUser() {
    const [Data, setData] = useState([]);
    useEffect(() => {
        fetchData();
    }, [])

   

    const fetchData = async()=>{
        try{
            
            const userData = await readAllUser();
            console.log(userData.data.data);
            
            setData(userData.data.data);

        }catch(err){
            console.log(err);
            
        }
    }
    const userDel = async (_id) => {

        console.log("Deleting resource ID:", _id);

        const res = await deleteUser(_id);

        console.log("Delete response:", res);

        if (res.data.success) {
            toast.success("User deleted successfully");
            fetchData();
        } else {
            toast.error("User not deleted");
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
                                <h2>Manage User</h2>
                            </div>
                        </div>

                        <div className="col-lg-12">
                            <div className="contact-us-content">
                                <div className="table-responsive">
                                    <table className="table">
                                        <thead>
                                            <tr>
                                                <th scope="col">Sr No.</th>
                                                <th scope="col">User name</th>
                                                <th scope="col">Email</th>
                                                <th scope="col">Role</th>
                                                <th scope="col">Phone number</th>
                                                <th scope="col">Address</th>
                                                
                                            </tr>
                                        </thead>
                                       
                                        
            
                                        <tbody className="text-white">
                                            {Data.length > 0 ? (
                                                Data.map((el, index) => (
                                                    <tr key={el._id}>
                                                        <td>{index + 1}</td>
                                                        <td>{el.name}</td>
                                                        <td>{el.email}</td>
                                                        <td>{el.role}</td>
                                                        <td>{el.phone}</td>
                                                        <td>{el.address}</td>
                            
                                                        <td><button onClick={(id) => {
                                                            userDel(el._id);
                                                        }} className="btn btn-danger">Delete</button></td>

                                                        {/* <td>
                                                            <Link
                                                                to={`/admin/updateResource/${el._id}`}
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
                                                        No user found.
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
export default ManageUser;