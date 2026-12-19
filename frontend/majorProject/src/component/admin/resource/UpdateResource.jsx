import { useState, useEffect } from "react"
import { toast } from "react-toastify";
import { useNavigate, useParams } from "react-router-dom";
import { readResourceById, updateResource } from "../../../services/ResourceServices";

function UpdateResource() {
    const navigate = useNavigate();
    const { _id } = useParams();
    const [name, setName] = useState("");
    const [type, setType] = useState("");
    const [location, setLocation] = useState("");
    const [capacity, setCapacity] = useState("");
    const [description, setDescription] = useState("");
    const [availabilityStatus, setAvailabilityStatus] = useState("available");
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        loadResource();
    }, [])

    // fill the form with old values
    const loadResource = async () => {
        try {
            const res = await readResourceById(_id);
            const r = res.data.data;
            setName(r.name);
            setType(r.type);
            setLocation(r.location);
            setCapacity(r.capacity);
            setDescription(r.description);
            setAvailabilityStatus(r.availabilityStatus);
        } catch (error) {
            console.log(error);
        }
    }

    const handleChange = async (e) => {
        e.preventDefault();
        // new resource is always "available" (set by backend)
        let data = { _id, name, type, location, capacity, description, availabilityStatus };
        setIsSubmitting(true);
        try {
            const res = await updateResource(data);
            if (res.data.success) {
                toast.success(res.data.message);
                navigate("/admin/manageResource");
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
                                <h2>Update Resource</h2>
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
                                            <input type="text" value={name} placeholder="Resource name" required onChange={(e) => setName(e.target.value)} />
                                        </fieldset>
                                    </div>
                                    <div className="col-lg-12">
                                        <fieldset>
                                            <select value={type} onChange={(e) => setType(e.target.value)} required>
                                                <option value="">Select type</option>
                                                <option value="classroom">Classroom</option>
                                                <option value="lab">Lab</option>
                                                <option value="equipment">Equipment</option>
                                            </select>
                                        </fieldset>
                                    </div>
                                    <div className="col-lg-12">
                                        <fieldset>
                                            <input type="text" value={location} placeholder="Location" required onChange={(e) => setLocation(e.target.value)} />
                                        </fieldset>
                                    </div>
                                    <div className="col-lg-12">
                                        <fieldset>
                                            <input type="number" value={capacity} placeholder="Capacity" required min="1" onChange={(e) => setCapacity(e.target.value)} />
                                        </fieldset>
                                    </div>
                                    <div className="col-lg-12">
                                        <fieldset>
                                            <input type="text" value={description} placeholder="Description" required onChange={(e) => setDescription(e.target.value)} />
                                        </fieldset>
                                    </div>
                                    <div className="col-lg-12">
                                        <fieldset>
                                            <label>Availability</label>
                                            <select value={availabilityStatus} onChange={(e) => setAvailabilityStatus(e.target.value)} required>
                                                <option value="">Status</option>
                                                <option value="available">Available</option>
                                                <option value="not available">Not Available</option>
                                            </select>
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
export default UpdateResource;
