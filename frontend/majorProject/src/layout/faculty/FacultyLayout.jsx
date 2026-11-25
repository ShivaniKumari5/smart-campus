import { Outlet } from "react-router-dom";
import FacultyHeader from "./FacultyHeader";
import FacultyFooter from "./FacultyFooter";

function FacultyLayout(){
    return(
        <>
        <FacultyHeader/>
        <Outlet></Outlet>
        <FacultyFooter/>
        
        </>

    )
}
export default FacultyLayout;