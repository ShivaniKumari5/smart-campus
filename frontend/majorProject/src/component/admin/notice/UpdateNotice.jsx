import { useState, useEffect } from "react"
import { toast } from "react-toastify";
import { useNavigate, useParams } from "react-router-dom";
import { readNoticeById, updateNotice } from "../../../services/NoticeServices";
import { readAllEvent } from "../../../services/EventServices";
import { getUserId } from "../../../services/AuthServices";

function UpdateNotice() {
    const navigate = useNavigate();
    const { _id } = useParams();
    const [events, setEvents] = useState([]);
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [noticeType, setNoticeType] = useState("");
    const [targetAudience, setTargetAudience] = useState("");
    const [publishDate, setPublishDate] = useState("");
    const [expiryDate, setExpiryDate] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        loadData();
    }, [])

    // events for the dropdown and old notice values
    const loadData = async () => {
        try {
            const ev = await readAllEvent();
            setEvents(ev.data.data);
            const res = await readNoticeById(_id);
            const n = res.data.data;
            setTitle(n.title);
            setContent(n.content);
            setNoticeType(n.noticeType);
            setTargetAudience(n.targetAudience);
            setPublishDate(n.publishDate ? n.publishDate.slice(0, 10) : "");
            setExpiryDate(n.expiryDate ? n.expiryDate.slice(0, 10) : "");
        } catch (error) {
            console.log(error);
        }
    }

    const handleChange = async (e) => {
        e.preventDefault();
        // creator is the logged in user (from session)
        let data = { _id, title, content, noticeType, targetAudience, publishDate, expiryDate, createdBy: getUserId() };
        setIsSubmitting(true);
        try {
            const res = await updateNotice(data);
            if (res.data.success) {
                toast.success(res.data.message);
                navigate("/admin/manageNotice");
            } else {
                toast.error(res.data.message);
            }
        } catch (err) {
            toast.error(err.response?.data?.message || "Something went wrong");
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <>
            <div className="page-heading">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-12">
                            <div className="header-text">
                                <h2>Update Notice</h2>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="contact-us section" id="contact">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-6">
                            <div className="contact-us-content">
                                <form onSubmit={handleChange}>
                                    <div className="row">
                                    <div className="col-lg-12">
                                        <fieldset>
                                            <select value={title} onChange={(e) => setTitle(e.target.value)} required>
                                                <option value="">Select Event</option>
                                                {events.map((el) => (
                                                    <option key={el._id} value={el.title}>{el.title}</option>
                                                ))}
                                            </select>
                                        </fieldset>
                                    </div>
                                    <div className="col-lg-12">
                                        <fieldset>
                                            <input type="text" value={content} placeholder="Notice content" required onChange={(e) => setContent(e.target.value)} />
                                        </fieldset>
                                    </div>
                                    <div className="col-lg-12">
                                        <fieldset>
                                            <select value={noticeType} onChange={(e) => setNoticeType(e.target.value)} required>
                                                <option value="">Notice type</option>
                                                <option value="general">General</option>
                                                <option value="event">Event</option>
                                                <option value="exam">Exam</option>
                                                <option value="urgent">Urgent</option>
                                            </select>
                                        </fieldset>
                                    </div>
                                    <div className="col-lg-12">
                                        <fieldset>
                                            <select value={targetAudience} onChange={(e) => setTargetAudience(e.target.value)} required>
                                                <option value="">Target audience</option>
                                                <option value="all">All</option>
                                                <option value="student">Students</option>
                                                <option value="faculty">Faculty</option>
                                            </select>
                                        </fieldset>
                                    </div>
                                    <div className="col-lg-12">
                                        <fieldset>
                                            <label>Publish Date</label>
                                            <input type="date" value={publishDate} placeholder="" required onChange={(e) => setPublishDate(e.target.value)} />
                                        </fieldset>
                                    </div>
                                    <div className="col-lg-12">
                                        <fieldset>
                                            <label>Expiry Date</label>
                                            <input type="date" value={expiryDate} placeholder="" required onChange={(e) => setExpiryDate(e.target.value)} />
                                        </fieldset>
                                    </div>
                                    <div className="col-lg-12">
                                        <fieldset>
                                            <button type="submit" disabled={isSubmitting}>
                                                {isSubmitting ? "Submitting..." : "Update"}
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
export default UpdateNotice;
