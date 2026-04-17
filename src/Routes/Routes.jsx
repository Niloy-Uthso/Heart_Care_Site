import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../Layouts/MainLayout";
import Home from "../Pages/Home";
import About from "../Pages/About";
import ErrorPage from "../Pages/ErrorPage";
import Register from "../Pages/Register";
import Login from "../Pages/Login";
import Doctors from "../Pages/Doctors";
import Diagnosis from "../Pages/Diagnosis";
// import MyAppointment from "../Pages/MyAppointment";
import MyReport from "../Pages/MyReport";
import DoctorVisit from "../Pages/DoctorVisit";
import AdminDashboard from "../Pages/AdminDashboard";
import PrivateRoute from "../Components/PrivateRoute";
import ForgetPass from "../Pages/ForgetPass";
import PatientRequests from "../Pages/PatientRequests";




const router=createBrowserRouter([
    {
    path: "/", 
    element: <MainLayout />,
    errorElement:<ErrorPage />, 
    children: [
        {
        index: true,
        element: <Home />
        },
        {
        path: "about",
        element: <About />
        },
        {
        path: "register",
        element: <Register />
        },
        {
        path: "login",
        element: <Login />
        },
        {
        path: "doctors",
        element: <Doctors />
        },
        {
            path:"patientreq",
            element:<PatientRequests></PatientRequests>
        },
        {
        path: "diagnosis",
        element: <PrivateRoute><Diagnosis /></PrivateRoute>
        },
        {
        path: "report",
        element: <PrivateRoute><MyReport /></PrivateRoute>
        },
        // {
        // path: "appointment",
        // element: <PrivateRoute><MyAppointment /></PrivateRoute>
        // },
        {
        path: "visit",
        element: <PrivateRoute><DoctorVisit /></PrivateRoute>
        },
        {
        path: "forgetpass",
        element: <ForgetPass></ForgetPass>
        }
    ]
    },
    {
    path: "/admin",
    element: <PrivateRoute><AdminDashboard /></PrivateRoute>,
    errorElement:<ErrorPage />
    }
])
export default router;