import { useState } from "react"
import { register } from "../../services/userServices";
import { toast } from "react-toastify";

function Register() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("")
    const [image, setImage] = useState("");
    const [role, setRole] = useState("");

    const handleChange = async (e) => {
        e.preventDefault();

        let formData = new FormData();
        formData.append('name', name);
        formData.append('email', email);
        formData.append('password', password);
        formData.append('role', role);
        formData.append('profileImage', image);

        register(formData).then((result) => {
            console.log(result.data);
            if (result.data.success) {
                toast.success(result.data.message);
            }
            else {
                toast.error(result.data.message);
            }
        }).catch((error) => {
            console.log(error);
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
                                <h2>Register</h2>
                            </div>
                        </div>

                        <div className="col-lg-12">
                            <div className="contact-us-content">
                                <form id="contact-form" action="" method="post" onSubmit={handleChange}>
                                    <div className="row">
                                        <div className="col-lg-12">
                                            <fieldset>
                                                <input
                                                    type="text"
                                                    name="name"
                                                    id="name"

                                                    placeholder="Your Name..."
                                                    required=""
                                                    onChange={(e) => setName(e.target.value)}
                                                />
                                            </fieldset>
                                        </div>
                                        <div className="col-lg-12">
                                            <fieldset>
                                                <input
                                                    type="text"
                                                    name="email"
                                                    id="email"
                                                    pattern="[^ @]*@[^ @]*"
                                                    placeholder="Your E-mail..."
                                                    required=""
                                                    onChange={(e) => setEmail(e.target.value)}
                                                />
                                            </fieldset>
                                        </div>
                                        <div className="col-lg-12">
                                            <fieldset>
                                                <input
                                                    type="password"
                                                    name="password"
                                                    id="password"
                                                    placeholder="Your Password..."
                                                    // autoComplete="on"
                                                    required=""
                                                    onChange={(eve) => setPassword(eve.target.value)}
                                                />
                                            </fieldset>
                                        </div>
                                        <div className="col-lg-12">
                                            <fieldset>
                                                <input
                                                    type="text"
                                                    name="role"
                                                    id="role"
                                                    placeholder="Role"
                                                    required=""
                                                    onChange={(e) => {
                                                        setRole(e.target.value)
                                                    }}
                                                />
                                            </fieldset>
                                        </div>
                                        <div className="col-lg-12">
                                            <fieldset>
                                                <input
                                                    type="file"
                                                    name="profileImage"
                                                    placeholder="Profile"
                                                    required=""
                                                    onChange={(e) => setImage(e.target.files[0])}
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
                                                    Register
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
export default Register