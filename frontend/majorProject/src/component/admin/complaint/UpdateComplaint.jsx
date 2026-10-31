import { useState } from "react"
import { toast } from "react-toastify";
import {  updateComp } from "../../../services/ComplaintServices";
import { useNavigate, useParams } from "react-router-dom";


function UpdateComplaint() {
    const [assignedTo, setAssignedTo] = useState();
    const [complaintStatus, setComplaintStatus] = useState();
    const [adminRemarks, setAdminRemarks] = useState();
    const [resolutionDetails, setResolutionDetails] = useState();
    
    const navigate = useNavigate();

    const { _id } = useParams();

    const handleChange = async (e) => {
        e.preventDefault();
        let data={
            _id: _id,
            assignedTo:assignedTo,
            complaintStatus:complaintStatus,
            adminRemarks:adminRemarks,
            resolutionDetails:resolutionDetails,
        }

       await updateComp(data).then((res)=>{
        console.log(data);
        if(res.data.success){
                toast.success(res.data.message);
                navigate("/admin/manageComp");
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
                                <h2>Update Complaint</h2>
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
                                                    name="assignedTo"
                                                    value={assignedTo}
                                                    id="assignedTo"
                                                    placeholder="Enter the name whom compalint is assigned..."
                                                    required=""
                                                    onChange={(e) => setAssignedTo(e.target.value)}

                                                />
                                            </fieldset>
                                        </div>
                                        <div className="col-lg-12">
                                            <fieldset>
                                                <input
                                                    type="text"
                                                    name="complaintStatus"
                                                    value={complaintStatus}
                                                    id="complaintStatus"
                                                    placeholder="Write compalint status..."
                                                    required=""
                                                    onChange={(e) => setComplaintStatus(e.target.value)}

                                                />
                                            </fieldset>
                                        </div>
                                        <div className="col-lg-12">
                                            <fieldset>
                                                  <textarea
                                                    placeholder="Enter admin remarks"
                                                    value={adminRemarks}
                                                    onChange={(e) => setAdminRemarks(e.target.value)}
                                                />

                                            </fieldset>
                                        </div>

                                        <div className="col-lg-12">
                                            <fieldset>
                                                <textarea
                                                    type="text"
                                                    placeholder="Enter resolution details..."
                                                    required=""
                                                    onChange={(e) => setResolutionDetails(e.target.value)}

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
export default UpdateComplaint;