import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Outlet } from "react-router-dom";
import FacultyHeader from "./FacultyHeader";
import FacultyFooter from "./FacultyFooter";

function FacultyLayout(){
    const nav = useNavigate();

    // not logged in or wrong user type -> go to login
    useEffect(() => {
        const token = localStorage.getItem("token");
        const role = localStorage.getItem("role");
        if (!token || (role !== "faculty")) {
            nav("/login");
        }
    }, [])

    return(
        <>
        <FacultyHeader/>
        <Outlet></Outlet>
        <FacultyFooter/>
        
        </>

    )
}
export default FacultyLayout;