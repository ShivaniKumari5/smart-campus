import { useState } from "react"
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { setData } from "../../services/AuthServices";
import { login } from "../../services/userServices";

function Login() {
  const nav = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleChange = async (e) => {
    e.preventDefault();
    let data = {
      email: email,
      password: password
    }
    console.log(data);
    login(data).then((res) => {
      console.log(res.data);
      if (res.data.success) {
        setData(res.data);
        toast.success(res.data.message);
        // Get logged-in user's role
            const role = res.data.data?.role?.trim().toLowerCase();

console.log("Logged-in user:", res.data.data);
console.log("User role:", role);

            // Redirect according to role
            if (role === "admin") {
                nav("/admin");
            }
            // else if (role === "student") {
            //     nav("/student");
            // }
            else if (role === "faculty") {
                nav("/faculty");
            }
            else {
                toast.error("Invalid user role");
            }
      } else {
        toast.error(res.data.message);
      }
    }).catch((err) => {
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
                <h2>Login</h2>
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
                          name="email"
                          value={email}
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
                          value={password}
                          placeholder="Your Password..."
                          onChange={(e) => setPassword(e.target.value)}
                          // autoComplete="on"
                          required=""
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
                          LOGIN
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
export default Login