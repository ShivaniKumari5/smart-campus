import { useState } from "react"
import { toast } from "react-toastify";
import { Link, useNavigate } from "react-router-dom";
import { setData } from "../../services/AuthServices";
import { login } from "../../services/UserServices";

function Login() {
  const nav = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    login({ email: email, password: password }).then((res) => {
      if (res.data.success) {
        setData(res.data);
        toast.success(res.data.message);
        // go to the page of the logged-in role
        const role = res.data.data?.role?.trim().toLowerCase();
        if (role === "admin") {
          nav("/admin");
        } else if (role === "faculty") {
          nav("/faculty");
        } else if (role === "student") {
          nav("/event");
        } else {
          toast.error("Invalid user role");
        }
      } else {
        toast.error(res.data.message);
      }
    }).catch((err) => {
      toast.error(err.response?.data?.message || "Login failed");
    }).finally(() => {
      setIsSubmitting(false);
    })
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2>Login</h2>
        <form onSubmit={handleChange}>
          <input type="email" value={email} placeholder="Email" required onChange={(e) => setEmail(e.target.value)} />
          <input type="password" value={password} placeholder="Password" required onChange={(e) => setPassword(e.target.value)} />
          <button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Submitting..." : "Login"}
          </button>
        </form>
        <p className="small-link">New student? <Link to="/register">Register here</Link></p>
      </div>
    </div>
  )
}
export default Login;
