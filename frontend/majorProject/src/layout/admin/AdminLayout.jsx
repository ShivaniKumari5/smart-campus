import { Outlet } from "react-router-dom";
import AdminHeader from "./AdminHeader";
import AdminFooter from "./AdminFooter";

function AdminLayout(){
    return(
        <>
        <AdminHeader/>
        <Outlet></Outlet>
        <AdminFooter/>
        
        </>

    )
}
export default AdminLayout;