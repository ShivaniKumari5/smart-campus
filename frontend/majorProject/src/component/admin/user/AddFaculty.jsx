import { useState } from "react"
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { addUser } from "../../../services/UserServices";

function AddFaculty() {
    const navigate = useNavigate();
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [phone, setPhone] = useState("");
    const [address, setAddress] = useState("");
    const [image, setImage] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleChange = async (e) => {
        e.preventDefault();
        if (password.length < 8) {
            toast.error("Password must be at least 8 characters");
            return;
        }
        let formData = new FormData();
        formData.append("name", name);
        formData.append("email", email);
        formData.append("password", password);
        formData.append("phone", phone);
        formData.append("address", address);
        formData.append("role", "faculty");
        if (image) {
            formData.append("profileImage", image);
        }
        setIsSubmitting(true);
        try {
            const res = await addUser(formData);
            if (res.data.success) {
                toast.success(res.data.message);
                navigate("/admin/manageUser");
            } else {
                toast.error(res.data.message);
            }
        } catch (error) {
            toast.error(error.response?.data?.message || "Faculty not added");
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
                                <h2>Add Faculty</h2>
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
                                            <input type="text" value={name} placeholder="Faculty name" required onChange={(e) => setName(e.target.value)} />
                                        </fieldset>
                                    </div>
                                    <div className="col-lg-12">
                                        <fieldset>
                                            <input type="email" value={email} placeholder="Email" required onChange={(e) => setEmail(e.target.value)} />
                                        </fieldset>
                                    </div>
                                    <div className="col-lg-12">
                                        <fieldset>
                                            <input type="password" value={password} placeholder="Password (minimum 8 characters)" minLength={8} required onChange={(e) => setPassword(e.target.value)} />
                                        </fieldset>
                                    </div>
                                    <div className="col-lg-12">
                                        <fieldset>
                                            <small style={{ color: "#777", marginLeft: "4px" }}>Password must be at least 8 characters</small>
                                        </fieldset>
                                    </div>
                                    <div className="col-lg-12">
                                        <fieldset>
                                            <input type="number" value={phone} placeholder="Phone number" required onChange={(e) => setPhone(e.target.value)} />
                                        </fieldset>
                                    </div>
                                    <div className="col-lg-12">
                                        <fieldset>
                                            <input type="text" value={address} placeholder="Address" required onChange={(e) => setAddress(e.target.value)} />
                                        </fieldset>
                                    </div>
                                    <div className="col-lg-12">
                                        <fieldset>
                                            <label>Profile image (optional)</label>
                                            <input type="file" accept="image/*" onChange={(e) => setImage(e.target.files[0])} />
                                        </fieldset>
                                    </div>
                                    <div className="col-lg-12">
                                        <fieldset>
                                            <button type="submit" disabled={isSubmitting}>
                                                {isSubmitting ? "Submitting..." : "Add Faculty"}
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
export default AddFaculty;
