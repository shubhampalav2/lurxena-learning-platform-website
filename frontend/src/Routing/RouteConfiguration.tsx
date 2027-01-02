import { Route, Routes } from "react-router-dom";
import Login from "../Pages/Login/Login";
import Signup from "../Pages/Signup/Signup";
import NotFound from "../Pages/NotFound/NotFound";
import { CatalogPage, CoursePage } from "../Pages/Catalog";
import ContactPage from "../Pages/Contact/ContactPage";
import Profile from "../Pages/Profile/Profile";
import ForgetPassword from "../Components/ForgetPassword/ForgetPassword";
import ResetPassword from "../Pages/ResetPassword/ResetPassword";
import Home from "../Pages/Home/Home";
import RestrictRouting from "./RestrictRouting";
import ProfileSidebar from "../Components/ProfileSidebar/ProfileSidebar";
import useAuth from "../hooks/useAuth";
import { ErrorRoutePage } from "../Components/ErrorBoundary/ErrorBoundary";
import About from "../Pages/About/About";

const RouteConfiguration = () => {
    const { logged } = useAuth();
    return (
        <div className={logged ? "authenticated-layout" : "route-layout"}>
            {logged && <ProfileSidebar />}
            <div className="route-content">
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/signup" element={<Signup />} />
                    <Route path="/catalog" element={<CatalogPage />} />
                    <Route path="/catalog/:courseSlug" element={<CoursePage />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/contact" element={<ContactPage />} />
                    <Route path="/profile" element={<RestrictRouting><Profile /></RestrictRouting>} />
                    <Route path="/forget-password" element={<ForgetPassword />} />
                    <Route path="/reset-password/:token" element={<ResetPassword />} />
                    <Route path="/error" element={<ErrorRoutePage />} />
                    <Route path="*" element={<NotFound />} />
                </Routes>
            </div>
        </div>
    )
}

export default RouteConfiguration;
