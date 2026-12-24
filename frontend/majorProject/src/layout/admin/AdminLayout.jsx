import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Outlet } from "react-router-dom";
import AdminHeader from "./AdminHeader";
import AdminFooter from "./AdminFooter";

function AdminLayout(){
    const nav = useNavigate();

    // not logged in or wrong user type -> go to login
    useEffect(() => {
        const token = localStorage.getItem("token");
        const role = localStorage.getItem("role");
        if (!token || (role !== "admin")) {
            nav("/login");
        }
    }, [])

    return(
        <>
        <AdminHeader/>
        <Outlet></Outlet>
        <AdminFooter/>
        
        </>

    )
}
export default AdminLayout;