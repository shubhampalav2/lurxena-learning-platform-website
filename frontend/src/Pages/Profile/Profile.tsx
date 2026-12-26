import { useState } from "react";
import PageLoader from "../../Components/Loader/PageLoader";
import "./Profile.css";
function Profile() {
    const [pageLoader] = useState<boolean>(true);
    return (
        <div className="profile-container">
            {pageLoader ? <PageLoader /> :
                <h2>Profile Page</h2>}
        </div>
    )
}

export default Profile;
