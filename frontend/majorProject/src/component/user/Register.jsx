import { useState } from "react"
import { toast } from "react-toastify";
import { Link, useNavigate } from "react-router-dom";
import { register } from "../../services/UserServices";

function Register() {
  const nav = useNavigate();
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
    formData.append("profileImage", image);

    setIsSubmitting(true);
    register(formData).then((result) => {
      if (result.data.success) {
        toast.success(result.data.message);
        nav("/login");
      } else {
        toast.error(result.data.message);
      }
    }).catch((err) => {
      toast.error(err.response?.data?.message || "Registration failed");
    }).finally(() => {
      setIsSubmitting(false);
    })
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2>Register</h2>
        <form onSubmit={handleChange}>
          <input type="text" value={name} placeholder="Full name" required onChange={(e) => setName(e.target.value)} />
          <input type="email" value={email} placeholder="Email" required onChange={(e) => setEmail(e.target.value)} />
          <input type="password" value={password} placeholder="Password (minimum 8 characters)" minLength={8} required onChange={(e) => setPassword(e.target.value)} />
          <input type="number" value={phone} placeholder="Phone number" required onChange={(e) => setPhone(e.target.value)} />
          <input type="text" value={address} placeholder="Address" required onChange={(e) => setAddress(e.target.value)} />
          <input type="file" accept="image/*" onChange={(e) => setImage(e.target.files[0])} />
          <button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Submitting..." : "Register"}
          </button>
        </form>
        <p className="small-link">Already registered? <Link to="/login">Login</Link></p>
      </div>
    </div>
  )
}
export default Register;
