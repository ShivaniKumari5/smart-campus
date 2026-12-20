import { BrowserRouter, Route, Routes } from "react-router-dom"; //  correct
import Dashboard from "./component/admin/Dashboard"
import Events from "./component/user/Events"
import Home from "./component/user/Home"
import AdminLayout from "./layout/admin/AdminLayout"
import UserLayout from "./layout/user/UserLayout";
import Services from "./component/user/Services";
import Courses from "./component/user/Courses";
import Team from "./component/user/Team";
import Contact from "./component/user/Contact";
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
import AddResBooking from "./component/admin/resourcebooking/AddResBooking";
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
import Certificate from "./component/user/Certificate";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<UserLayout />}>
            <Route index element={<Home />}></Route>
            <Route path="/event" element={<Events />}></Route>
            <Route path="/service" element={<Services />}></Route>
            <Route path="/courses" element={<Courses />}></Route>
            <Route path="/team" element={<Team />}></Route>
            <Route path="/contact" element={<Contact />}></Route>
            <Route path="/login" element={<Login />}></Route>
            <Route path="/register" element={<Register />}></Route>
            <Route path="/certificate" element={<Certificate />}></Route>

          </Route>

          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<Dashboard />}></Route>
            <Route path="/admin/addEvent" element={<AddEvent />}></Route>
            <Route path="/admin/updateEvent/:_id" element={<UpdateEvent />}></Route>
            <Route path="/admin/manageEvent" element={<ManageEvent />}></Route>
            <Route path="/admin/addNotice" element={<AddNotice />}></Route>
            <Route path="/admin/updateNotice/:_id" element={<UpdateNotice />}></Route>
            <Route path="/admin/manageNotice" element={<ManageNotice />}></Route>
            <Route path="/admin/manageComp" element={<ManageComplaint />}></Route>
            <Route path="/admin/addResource" element={<AddResource />}></Route>
            <Route path="/admin/updateResource/:_id" element={<UpdateResource />}></Route>
            <Route path="/admin/manageResource" element={<ManageResource />}></Route>
            <Route path="/admin/addResBooking" element={<AddResBooking />}></Route>
            <Route path="/admin/manageResBooking" element={<ManageResBooking />}></Route>
            <Route path="/admin/manageUser" element={<ManageUser />}></Route>
            <Route path="/admin/addFaculty" element={<AddFaculty />}></Route>
            <Route path="/admin/manageCompetition" element={<ManageCompetition />}></Route>


          </Route>

          <Route path="/faculty" element={<FacultyLayout />}>
            <Route index element={<FacultyDashboard />}></Route>
            <Route path="/faculty/addEvent" element={<FacultyAddEvent />}></Route>
            <Route path="/faculty/viewevent" element={<ViewEvents />}></Route>
            <Route path="/faculty/viewCompetition" element={<ViewCompetition />}></Route>
            <Route path="/faculty/manageResource" element={<ManageFacultyResources />}></Route>
            <Route path="/faculty/resourceAllocation" element={<ResourceAllocation />}></Route>
            <Route path="/faculty/addComplaint" element={<AddComplaint />}></Route>
            <Route path="/faculty/addNotice" element={<AddNotice />}></Route>

          </Route>


        </Routes>
        <ToastContainer />
      </BrowserRouter>
    </>
  )

}

export default App
