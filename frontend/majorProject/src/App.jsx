import { BrowserRouter, Route, Routes } from "react-router-dom"; // ✅ correct
import Dashboard from "./component/admin/Dashboard"
import Events from "./component/user/Events"
import Home from "./component/user/Home"
import AdminLayout from "./layout/admin/AdminLayout"
import UserLayout from "./layout/user/UserLayout";
import Services from "./component/user/Services";
import Courses from "./component/user/Courses";
import Team from "./component/user/Team";
import Register from "./component/user/Register";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<UserLayout />}>
            <Route index element={<Home />}></Route>
            <Route path="/event" element={<Events />}></Route>
            <Route path="/service" element={<Services/>}></Route>
            <Route path="/courses" element={<Courses/>}></Route>
            <Route path="/team" element={<Team/>}></Route>
            <Route path="/register" element={<Register/>}></Route>
            
          </Route>

          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<Dashboard />}></Route>
          </Route>


        </Routes>
        {/* <ToastContainer /> */}
      </BrowserRouter>
    </>
  )

}

export default App
