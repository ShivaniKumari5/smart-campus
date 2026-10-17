import { Outlet } from "react-router-dom";
import User_Header from "./User_Header"
import User_Footer from "./User_footer";


export default function User_Layout(){
    return(
        <>
            
            <User_Header/>
            <Outlet/>
            <User_Footer/>
        </>
    )
}
