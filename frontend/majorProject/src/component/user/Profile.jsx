import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import { readUserById, updateUser } from "../../services/UserServices";
import { getUserId } from "../../services/AuthServices";

function Profile() {
    const nav = useNavigate();

    // not logged in or wrong user type -> go to login
    useEffect(() => {
        const token = localStorage.getItem("token");
        const role = localStorage.getItem("role");
        if (!token || (role !== "student" && role !== "faculty")) {
            nav("/login");
        }
    }, [])

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [address, setAddress] = useState("");
    const [imageUrl, setImageUrl] = useState("");
    const [image, setImage] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        loadProfile();
    }, [])

    // fill the form with old values
    const loadProfile = async () => {
        try {
            const res = await readUserById(getUserId());
            const u = res.data.data;
            setName(u.name);
            setEmail(u.email);
            setPhone(u.phone || "");
            setAddress(u.address || "");
            setImageUrl(u.profileImageUrl || "");
        } catch (error) {
            console.log(error);
        }
    }

    const handleChange = async (e) => {
        e.preventDefault();
        let formData = new FormData();
        formData.append("_id", getUserId());
        formData.append("name", name);
        formData.append("phone", phone);
        formData.append("address", address);
        if (image) {
            formData.append("profileImage", image);
        }
        setIsSubmitting(true);
        try {
            const res = await updateUser(formData);
            if (res.data.success) {
                toast.success("Profile updated successfully");
                localStorage.setItem("name", name);
                if (res.data.data.profileImageUrl) {
                    setImageUrl(res.data.data.profileImageUrl);
                }
            } else {
                toast.error(res.data.message);
            }
        } catch (err) {
            toast.error(err.response?.data?.message || "Profile not updated");
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <>
            <div className="page-heading">
                <div className="container">
                    <div className="header-text">
                        <h2>My Profile</h2>
                    </div>
                </div>
            </div>

            <div className="contact-us section">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-6">
                            <div className="contact-us-content">
                                <form onSubmit={handleChange}>
                                    <div className="row">
                                <div className="col-lg-12">
                                    <fieldset>
                                        {imageUrl && <img src={imageUrl} alt="profile" style={{ width: "90px", height: "90px", borderRadius: "50%", objectFit: "cover", marginBottom: "10px" }} />}
                                    </fieldset>
                                </div>
                                <div className="col-lg-12">
                                    <fieldset>
                                        <label>Name</label>
                                    <input type="text" value={name} placeholder="Name" required onChange={(e) => setName(e.target.value)} />
                                    </fieldset>
                                </div>
                                <div className="col-lg-12">
                                    <fieldset>
                                        <label>Email (can not be changed)</label>
                                    <input type="email" value={email} disabled />
                                    </fieldset>
                                </div>
                                <div className="col-lg-12">
                                    <fieldset>
                                        <label>Phone</label>
                                    <input type="number" value={phone} placeholder="Phone number" required onChange={(e) => setPhone(e.target.value)} />
                                    </fieldset>
                                </div>
                                <div className="col-lg-12">
                                    <fieldset>
                                        <label>Address</label>
                                    <input type="text" value={address} placeholder="Address" required onChange={(e) => setAddress(e.target.value)} />
                                    </fieldset>
                                </div>
                                <div className="col-lg-12">
                                    <fieldset>
                                        <label>Change profile image (optional)</label>
                                    <input type="file" accept="image/*" onChange={(e) => setImage(e.target.files[0])} />
                                    </fieldset>
                                </div>
                                <div className="col-lg-12">
                                    <fieldset>
                                        <button type="submit" disabled={isSubmitting}>
                                            {isSubmitting ? "Submitting..." : "Update Profile"}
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
export default Profile;
