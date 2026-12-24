import { useState } from "react"
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { addResource } from "../../../services/ResourceServices";

function AddResource() {
    const navigate = useNavigate();
    const [name, setName] = useState("");
    const [type, setType] = useState("");
    const [location, setLocation] = useState("");
    const [capacity, setCapacity] = useState("");
    const [description, setDescription] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleChange = async (e) => {
        e.preventDefault();
        // new resource is always "available" (set by backend)
        let data = { name, type, location, capacity, description };
        setIsSubmitting(true);
        try {
            const res = await addResource(data);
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
                                <h2>Add Resource</h2>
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
                                            <button type="submit" disabled={isSubmitting}>
                                                {isSubmitting ? "Submitting..." : "Add Resource"}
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
export default AddResource;
