import { NavLink, useNavigate } from "react-router-dom";
import useAuth from "../../hooks/useAuth";
import "./ProfileSidebar.css";

function ProfileSidebar() {
    const { logged } = useAuth();
    const navigate = useNavigate();

    if (!logged) return null;

    const logout = () => {
        localStorage.clear();
        navigate("/", { replace: true });
    };

    return (
        <aside className="profile-sidebar" aria-label="Profile navigation">
            <nav>
                <NavLink end to="/profile" className={({ isActive }) => `profile-sidebar-link${isActive ? " is-active" : ""}`}><span aria-hidden="true">{'\u25c9'}</span>My Profile</NavLink>
                <NavLink to="/enrolled-courses" className="profile-sidebar-link"><span aria-hidden="true">{'\u25a3'}</span>Enrolled Courses</NavLink>
                <NavLink to="/wishlist" className="profile-sidebar-link"><span aria-hidden="true">{'\u2661'}</span>Wishlist</NavLink>
                <NavLink to="/purchase-history" className="profile-sidebar-link"><span aria-hidden="true">{'\u25a4'}</span>Purchase History</NavLink>
                <NavLink to="/courses" className="profile-sidebar-link"><span aria-hidden="true">{'\u25c8'}</span>Courses</NavLink>
                <div className="profile-sidebar-divider" />
                <NavLink to="/settings" className="profile-sidebar-link"><span aria-hidden="true">{'\u2699'}</span>Settings</NavLink>
                <button className="profile-sidebar-link" type="button" onClick={logout}><span aria-hidden="true">{'\u21e5'}</span>Log Out</button>
            </nav>
        </aside>
    );
}

export default ProfileSidebar;
