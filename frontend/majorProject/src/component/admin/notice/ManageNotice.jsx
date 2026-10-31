import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import { deleteNotice, readAllNotice } from "../../../services/NoticeServices";

function ManageNotice() {
    const [Data, setData] = useState([]);
    useEffect(() => {
        fetchData();
    }, [])

    const fetchData = async () => {
        try {
            const noticeData = await readAllNotice();
            console.log("Notice Data:", noticeData.data.data);
            setData(noticeData.data.data);
        } catch (error) {
            console.error("Error fetching events:", error);
        }

    }
    const noticeDel = async (_id) => {

        console.log("Deleting event ID:", _id);

        const res = await deleteNotice(_id);

        console.log("Delete response:", res);

        if (res.data.success) {
            toast.success("Notice deleted successfully");
            fetchData();
        } else {
            toast.error("Notice not deleted");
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
                                <h2>Manage Notice</h2>
                            </div>
                        </div>

                        <div className="col-lg-12">
                            <div className="contact-us-content">
                                <div className="table-responsive">
                                    <table className="table">
                                        <thead>
                                            <tr>
                                                <th scope="col">Sr No.</th>
                                                <th scope="col">Notice Name</th>
                                                <th scope="col">Content</th>
                                                <th scope="col">Notice Type</th>
                                                <th scope="col">Targeted Audience</th>
                                                <th scope="col">Created By</th>
                                                <th scope="col">Publish Date</th>
                                                <th scope="col">Expiry Date</th>                                               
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
                                                        <td>{el.content}</td>
                                                        <td>{el.noticeType}</td>
                                                        <td>{el.targetAudience}</td>
                                                        <td>{el.createdBy}</td>
                                                        <td>{el.publishDate}</td>
                                                        <td>{el.expiryDate}</td>
                                                        <td><button onClick={(id) => {
                                                            noticeDel(el._id);
                                                        }} className="btn btn-danger">Delete</button></td>

                                                        <td>
                                                            <Link
                                                                to={`/admin/updateNotice/${el._id}`}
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
export default ManageNotice;