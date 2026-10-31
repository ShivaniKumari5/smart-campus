import { useState } from "react"
import { toast } from "react-toastify";
import { useNavigate, useParams } from "react-router-dom";
import { updateResource } from "../../../services/ResourceServices";

function UpdateResource() {
    const [name, setName] = useState();
    const [type, setType] = useState();
    const [location, setLocation] = useState();
    const [capacity, setCapacity] = useState();
    const [description, setDescription] = useState();
    const [availabilityStatus, setAvailabilityStatus] = useState();
    
    const navigate = useNavigate();

    const { _id } = useParams();

    const handleChange = async (e) => {
        
        e.preventDefault();
        let data={
            _id: _id,
            name: name,
            type: type,
            location: location,
            capacity: capacity,
            description: description,
            availabilityStatus: availabilityStatus,

        }

       await updateResource(data).then((res)=>{
        console.log(data);
        if(res.data.success){
                toast.success(res.data.message);
                navigate("/admin/manageResource");
                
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
                                <h2>Update Notice</h2>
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
                                                    name="name"
                                                    value={name}
                                                    id="name"
                                                    placeholder="Write resource name..."
                                                    required=""
                                                    onChange={(e) => setName(e.target.value)}

                                                />
                                            </fieldset>
                                        </div>
                                        <div className="col-lg-12">
                                            <fieldset>
                                                <input
                                                    type="text"
                                                    name="type"
                                                    value={type}
                                                    id="type"
                                                    placeholder="Write resource type..."
                                                    required=""
                                                    onChange={(e) => setType(e.target.value)}

                                                />
                                            </fieldset>
                                        </div>
                                        <div className="col-lg-12">
                                            <fieldset>
                                                <input
                                                    type="text"
                                                    name="location"
                                                    value={location}
                                                    id="location"
                                                    placeholder="Enter Location..."
                                                    required=""
                                                    onChange={(e)=>setLocation(e.target.value)}

                                                />
                                            </fieldset>
                                        </div>


                                        <div className="col-lg-12">
                                            <fieldset>

                                                <input
                                                    type="text"
                                                    name="capacity"
                                                    value={capacity}
                                                    id="capacity"
                                                    placeholder="Enter capacity ..."
                                                    required=""
                                                    onChange={(e) => setCapacity(e.target.value)}

                                                />
                                            </fieldset>
                                        </div>
                                        <div className="col-lg-12">
                                            <fieldset>
                                                <input
                                                    type="text"
                                                    name="description"
                                                    value={description}
                                                    id="description"
                                                    placeholder="Enter description..."
                                                    required=""
                                                    onChange={(e) => setDescription(e.target.value)}

                                                />
                                               

                                            </fieldset>
                                        </div>
                                        <div className="col-lg-12">
                                            <fieldset>
                                                <input
                                                    type="text"
                                                    name="availabilityStatus"
                                                    value={availabilityStatus}
                                                    id="availabilityStatus"
                                                    placeholder="Enter available status..."
                                                    required=""
                                                    onChange={(e) => setAvailabilityStatus(e.target.value)}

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
export default UpdateResource;