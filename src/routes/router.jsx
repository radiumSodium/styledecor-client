import { createBrowserRouter } from "react-router-dom";
import HomeLayout from "../layouts/HomeLayout";
import AuthLayout from "../layouts/AuthLayout";
import ErrorPage from "../pages/Error/ErrorPage";

import Home from "../pages/Home/Home";
import Services from "../pages/Services/Services";
import ServiceDetails from "../pages/Services/ServiceDetails";
import About from "../pages/About/About";
import Contact from "../pages/Contact/Contact";

import Login from "../pages/Auth/Login";
import Register from "../pages/Auth/Register";

import PrivateRoute from "./PrivateRoute";

import DashboardLayout from "../pages/Dashboard/Dashboard";
import MyProfile from "../pages/Dashboard/MyProfile";
import MyBookings from "../pages/Dashboard/MyBookings";
import PaymentHistory from "../pages/Dashboard/PaymentHistory";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <HomeLayout />,
    errorElement: <ErrorPage />, // ✅ handles home + children errors
    children: [
      { index: true, element: <Home /> },
      { path: "services", element: <Services /> },
      { path: "services/:id", element: <ServiceDetails /> },
      { path: "about", element: <About /> },
      { path: "contact", element: <Contact /> },
    ],
  },

  {
    path: "/auth",
    element: <AuthLayout />,
    errorElement: <ErrorPage />, // ✅ auth errors
    children: [
      { path: "login", element: <Login /> },
      { path: "register", element: <Register /> },
    ],
  },

  {
    path: "/dashboard",
    element: (
      <PrivateRoute>
        <DashboardLayout />
      </PrivateRoute>
    ),
    errorElement: <ErrorPage />, // ✅ dashboard errors
    children: [
      { index: true, element: <MyProfile /> },
      { path: "bookings", element: <MyBookings /> },
      { path: "payments", element: <PaymentHistory /> },
    ],
  },

  // ✅ GLOBAL FALLBACK (very important)
  {
    path: "*",
    element: <ErrorPage />,
  },
]);
