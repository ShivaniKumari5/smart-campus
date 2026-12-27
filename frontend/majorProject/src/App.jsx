import { BrowserRouter, Route, Routes } from "react-router-dom"; //  correct
import Dashboard from "./component/admin/Dashboard"
import Events from "./component/user/Events"
import Home from "./component/user/Home"
import AdminLayout from "./layout/admin/AdminLayout"
import UserLayout from "./layout/user/UserLayout";
import Login from "./component/user/Login";
import Register from "./component/user/Register";
import { ToastContainer } from "react-toastify";
import AddEvent from "./component/admin/event/AddEvent";
import UpdateEvent from "./component/admin/event/UpdateEvent";
import ManageEvent from "./component/admin/event/ManageEvent";
import AddNotice from "./component/admin/notice/AddNotice";
import UpdateNotice from "./component/admin/notice/UpdateNotice";
import ManageNotice from "./component/admin/notice/ManageNotice";
import ManageComplaint from "./component/admin/complaint/ManageComplaint";
import AddResource from "./component/admin/resource/AddResource";
import UpdateResource from "./component/admin/resource/UpdateResource";
import ManageResource from "./component/admin/resource/ManageResource";
import ManageResBooking from "./component/admin/resourcebooking/ManageResBooking";
import ManageUser from "./component/admin/user/ManageUser";
import FacultyLayout from "./layout/faculty/FacultyLayout";
import FacultyDashboard from "./component/faculty/FacultyDashboard";
import AddFaculty from "./component/admin/user/AddFaculty";
import ManageCompetition from "./component/admin/competition/ManageCompetition";
import ViewEvents from "./component/faculty/events/ViewEvents";
import ViewCompetition from "./component/faculty/competition/ViewCompetition";

import AddComplaint from "./component/faculty/complaint/AddComplaint";
import FacultyAddEvent from "./component/faculty/events/AddEvent";
import ManageFacultyResources from "./component/faculty/resource/ManageFacultyResources";
import ResourceAllocation from "./component/faculty/resource/ResourceAllocation";
// import Certificate from "./component/user/Certificate";

import ViewComplaints from "./component/faculty/complaint/ViewComplaints";
import UpdateComplaint from "./component/admin/complaint/UpdateComplaint";
import AddCompetition from "./component/admin/competition/AddCompetition";
import UpdateCompetition from "./component/admin/competition/UpdateCompetition";
import ManageCompRegistration from "./component/admin/compregistration/ManageCompRegistration";
import CompRegistrations from "./component/faculty/competition/CompRegistrations";
import MyRequests from "./component/faculty/resource/MyRequests";
import RequestResource from "./component/faculty/resource/RequestResource";
import MyRegistrations from "./component/user/MyRegistrations";
import Certificate from "./component/user/Certificate";
import Services from "./component/user/Services";
import EventDetail from "./component/user/EventDetail";
import Profile from "./component/user/Profile";
import Complaint from "./component/user/Complaint";
import Notices from "./component/user/Notices";
import Chatbot from "./component/Chatbot";
import FloatingChatbot from "./component/FloatingChatbot";


function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<UserLayout />}>
            <Route index element={<Home />}></Route>
            <Route path="/chatbot" element={<Chatbot />} />
            <Route path="/event" element={<Events />}></Route>
            <Route path="/login" element={<Login />}></Route>
            <Route path="/register" element={<Register />}></Route>
            {/*<Route path="/certificate" element={<Certificate />}></Route> */}

            <Route path="/services" element={<Services />}></Route>
            <Route path="/event/:_id" element={<EventDetail />}></Route>
            <Route path="/profile" element={<Profile />}></Route>
            <Route path="/complaint" element={<Complaint />}></Route>
            <Route path="/notice" element={<Notices />}></Route>
            <Route path="/myregistrations" element={<MyRegistrations />}></Route>
            <Route path="/certificate/:_id" element={<Certificate />}></Route>


          </Route>

          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<Dashboard />}></Route>
            <Route path="/admin/chatbot" element={<Chatbot />} />
            <Route path="/admin/addEvent" element={<AddEvent />}></Route>
            <Route path="/admin/updateEvent/:_id" element={<UpdateEvent />}></Route>
            <Route path="/admin/manageEvent" element={<ManageEvent />}></Route>
            <Route path="/admin/addNotice" element={<AddNotice />}></Route>
            <Route path="/admin/updateNotice/:_id" element={<UpdateNotice />}></Route>
            <Route path="/admin/manageNotice" element={<ManageNotice />}></Route>
            <Route path="/admin/manageComp" element={<ManageComplaint />}></Route>
            <Route path="/admin/updateComplaint/:_id" element={<UpdateComplaint />}></Route>
            <Route path="/admin/addResource" element={<AddResource />}></Route>
            <Route path="/admin/updateResource/:_id" element={<UpdateResource />}></Route>
            <Route path="/admin/manageResource" element={<ManageResource />}></Route>
            <Route path="/admin/manageResBooking" element={<ManageResBooking />}></Route>
            <Route path="/admin/manageUser" element={<ManageUser />}></Route>
            <Route path="/admin/addFaculty" element={<AddFaculty />}></Route>
            <Route path="/admin/manageCompetition" element={<ManageCompetition />}></Route>
            <Route path="/admin/addCompetition" element={<AddCompetition />}></Route>
            <Route path="/admin/updateCompetition/:_id" element={<UpdateCompetition />}></Route>
            <Route path="/admin/manageReg" element={<ManageCompRegistration />}></Route>


          </Route>

          <Route path="/faculty" element={<FacultyLayout />}>
            <Route index element={<FacultyDashboard />}></Route>
            <Route path="/faculty/addEvent" element={<FacultyAddEvent />}></Route>
            <Route path="/faculty/chatbot" element={<Chatbot />} />
            <Route path="/faculty/viewevent" element={<ViewEvents />}></Route>
            <Route path="/faculty/viewCompetition" element={<ViewCompetition />}></Route>

            <Route path="/faculty/manageResource" element={<ManageFacultyResources />}></Route>
            <Route path="/faculty/resourceAllocation" element={<ResourceAllocation />}></Route>
            <Route path="/faculty/addComplaint" element={<AddComplaint />}></Route>

            <Route path="/faculty/registrations/:_id" element={<CompRegistrations />}></Route>
            <Route path="/faculty/requestResource" element={<RequestResource />}></Route>
            <Route path="/faculty/notices" element={<Notices />}></Route>
            <Route path="/faculty/profile" element={<Profile />}></Route>
            <Route path="/faculty/myRequests" element={<MyRequests />}></Route>
            <Route path="/faculty/complaints" element={<ViewComplaints />}></Route>

            <Route path="/faculty/addNotice" element={<AddNotice />}></Route>

          </Route>


        </Routes>
        <FloatingChatbot />
        <ToastContainer />
      </BrowserRouter>
    </>
  )

}

export default App
