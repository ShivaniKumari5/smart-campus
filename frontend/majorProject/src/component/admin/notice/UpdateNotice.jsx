import { useState } from "react"
import { toast } from "react-toastify";
import { useNavigate, useParams } from "react-router-dom";
import { updateNotice } from "../../../services/NoticeServices";

function UpdateNotice() {
    const [title, setTitle] = useState();
    const [content, setContent] = useState();
    const [noticeType, setNoticeType] = useState();
    const [targetAudience, setTargetAudience] = useState();
    const [createdBy, serCreatedBy] = useState();
    const [publishDate, setPublishDate] = useState();
    const [expiryDate, setExpiryDate] = useState();

    const navigate = useNavigate();

    const { _id } = useParams();

    const handleChange = async (e) => {
        
        e.preventDefault();
        let data={
            _id: _id,
            title:title,
            content: content,
            noticeType: noticeType,
            targetAudience: targetAudience,
            createdBy: createdBy,
            publishDate: publishDate,
            expiryDate: expiryDate

        }

       await updateNotice(data).then((res)=>{
        console.log(data);
        if(res.data.success){
                toast.success(res.data.message);
                navigate("/admin/manageNotice");
                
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
                                                    name="title"
                                                    value={title}
                                                    id="title"
                                                    placeholder="Enter Title Of Notice ..."
                                                    required=""
                                                    onChange={(e) => setTitle(e.target.value)}

                                                />
                                            </fieldset>
                                        </div>
                                        <div className="col-lg-12">
                                            <fieldset>
                                                <input
                                                    type="text"
                                                    name="content"
                                                    value={content}
                                                    id="content"
                                                    placeholder="Write notice content..."
                                                    required=""
                                                    onChange={(e) => setContent(e.target.value)}

                                                />
                                            </fieldset>
                                        </div>
                                        <div className="col-lg-12">
                                            <fieldset>
                                                <input
                                                    type="text"
                                                    name="noticeType"
                                                    value={noticeType}
                                                    id="noticeType"
                                                    placeholder="Enter Notice type..."
                                                    required=""
                                                    onChange={(e) => setNoticeType(e.target.value)}

                                                />
                                            </fieldset>
                                        </div>


                                        <div className="col-lg-12">
                                            <fieldset>

                                                <input
                                                    type="text"
                                                    name="targetAudience"
                                                    value={targetAudience}
                                                    id="targetAudience"
                                                    placeholder="Enter target audience ..."
                                                    required=""
                                                    onChange={(e) => setTargetAudience(e.target.value)}

                                                />
                                            </fieldset>
                                        </div>
                                        <div className="col-lg-12">
                                            <fieldset>

                                                <input
                                                    type="text"
                                                    placeholder="Enter Creator User ID"
                                                    value={createdBy}
                                                    onChange={(e) => serCreatedBy(e.target.value)}
                                                />

                                            </fieldset>
                                        </div>
                                        <div className="col-lg-12">
                                            <fieldset>
                                                <input
                                                    type="date"
                                                    name="publishDate"
                                                    value={publishDate}
                                                    id="publishDate"
                                                    placeholder="Enter pubish date..."
                                                    required=""
                                                    onChange={(e) => setPublishDate(e.target.value)}

                                                />
                                            </fieldset>
                                        </div>
                                        <div className="col-lg-12">
                                            <fieldset>
                                                <input
                                                    type="date"
                                                    name="expiryDate"
                                                    value={expiryDate}
                                                    id="expiryDate"
                                                    placeholder="Enter expiry date..."
                                                    required=""
                                                    onChange={(e) => setExpiryDate(e.target.value)}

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
export default UpdateNotice