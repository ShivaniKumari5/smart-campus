import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { readRegById } from "../../services/CompRegistration";

function Certificate() {
    const nav = useNavigate();

    // not logged in or wrong user type -> go to login
    useEffect(() => {
        const token = localStorage.getItem("token");
        const role = localStorage.getItem("role");
        if (!token || (role !== "student")) {
            nav("/login");
        }
    }, [])

    const { _id } = useParams(); // registration id
    const [reg, setReg] = useState(null);

    useEffect(() => {
        fetchData();
    }, [])

    const fetchData = async () => {
        try {
            const res = await readRegById(_id);
            setReg(res.data.data);
        } catch (error) {
            console.log(error);
        }
    }

    if (!reg || !reg.position) {
        return <h3 className="text-center" style={{ marginTop: "150px" }}>Certificate not available yet.</h3>;
    }

    // text for the certificate
    let heading = "Certificate of Participation";
    let line = "for participating in";
    if (reg.position === "1") { heading = "Certificate of Excellence"; line = "for securing FIRST position in"; }
    if (reg.position === "2") { heading = "Certificate of Excellence"; line = "for securing SECOND position in"; }
    if (reg.position === "3") { heading = "Certificate of Excellence"; line = "for securing THIRD position in"; }

    return (
        <>
            <style>{`
.cert-wrap { padding: 120px 20px 40px; text-align: center; }
.cert-box {
    width: 900px; max-width: 100%; margin: 0 auto; padding: 50px 30px;
    background: #fffdf5; color: #333;
    border: 12px double #7266d5; font-family: Georgia, serif;
}
.cert-box h1 { font-size: 40px; color: #7266d5; margin-bottom: 10px; }
.cert-box .small { font-size: 18px; margin: 10px 0; }
.cert-box .name { font-size: 36px; font-style: italic; border-bottom: 2px solid #333; display: inline-block; padding: 0 30px; margin: 15px 0; }
.cert-box .comp { font-size: 26px; font-weight: bold; margin: 10px 0; }
.cert-footer { display: flex; justify-content: space-between; margin-top: 50px; font-size: 16px; }
.cert-btn { margin-top: 20px; }
@media print {
    header, footer, .cert-btn { display: none !important; }
    .cert-wrap { padding: 0; }
}
`}</style>

            <div className="cert-wrap">
                <div className="cert-box">
                    <h1>{heading}</h1>
                    <p className="small">This is proudly presented to</p>
                    <div className="name">{reg.userId?.name}</div>
                    <p className="small">{line}</p>
                    <div className="comp">{reg.competitionId?.title}</div>
                    <p className="small">in the event {reg.eventId?.title}</p>
                    <div className="cert-footer">
                        <span>Certificate No: {reg._id.slice(-6).toUpperCase()}</span>
                        <span>Date: {reg.updatedAt ? reg.updatedAt.slice(0, 10) : ""}</span>
                        <span>EduSphere Smart Campus</span>
                    </div>
                </div>
                <button className="orange-button cert-btn" onClick={() => window.print()}>Print / Save as PDF</button>
            </div>
        </>
    )
}
// <<<<<<< HEAD
export default Certificate;
// =======
// export default Certificate;
// >>>>>>> eccdcd52ed481c11af1b017722fbf0a2b4d1ca81
