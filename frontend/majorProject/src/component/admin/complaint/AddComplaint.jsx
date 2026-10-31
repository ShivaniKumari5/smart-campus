import { useState } from "react"
import { toast } from "react-toastify";
import { addComplaint } from "../../../services/ComplaintServices";


function AddComplaint() {
    const [title, setTitle] = useState();
    const [category, setCategory] = useState();
    const [userId, setUserId] = useState();
    const [description, setDescription] = useState();
    

    const handleChange = async (e) => {
        e.preventDefault();
        let data={
            title:title,
            category:category,
            userId:userId,
            description:description,
        }

       await addComplaint(data).then((res)=>{
        console.log(data);
        if(res.data.success){
                toast.success(res.data.message);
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
                                <h2>Add Complaint</h2>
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
                                                    name="title"
                                                    value={title}
                                                    id="title"
                                                    placeholder="Enter Complaint..."
                                                    required=""
                                                    onChange={(e) => setTitle(e.target.value)}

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
                                                    placeholder="Your compalint description..."
                                                    required=""
                                                    onChange={(e) => setDescription(e.target.value)}

                                                />
                                            </fieldset>
                                        </div>
                                        <div className="col-lg-12">
                                            <fieldset>
                                                  <input
                                                    type="text"
                                                    placeholder="Enter User ID whose raise the complaint"
                                                    value={userId}
                                                    onChange={(e) => setUserId(e.target.value)}
                                                />

                                            </fieldset>
                                        </div>

                                        <div className="col-lg-12">
                                            <fieldset>
                                                <input
                                                    type="text"
                                                    name="category"
                                                    value={category}
                                                    id="category"
                                                    placeholder="Enter category..."
                                                    required=""
                                                    onChange={(e) => setCategory(e.target.value)}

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
                                                    Add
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
export default AddComplaint;