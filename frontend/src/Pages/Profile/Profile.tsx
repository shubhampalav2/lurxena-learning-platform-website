import useAuth from "../../hooks/useAuth";
import "./Profile.css";

function Profile() {
    const { user } = useAuth();
    const firstName = user?.firstName ?? "";
    const lastName = user?.lastName ?? "";
    const fullName = [firstName, lastName].filter(Boolean).join(" ") ?? "Your profile";
    const initials = fullName.split(/\s+/).map((part: string) => part[0]).slice(0, 2).join("").toUpperCase() || "U";

    return (
        <div className="profile-layout profile-layout-no-sidebar">

            <main className="profile-main" id="my-profile">
                <h1>My Profile</h1>
                <section className="profile-card profile-summary" aria-label="Profile summary">
                    <div className="profile-summary-user">
                        {user?.image ? <img className="profile-page-avatar" src={user.image} alt={`${fullName} profile`} /> : <span className="profile-page-avatar profile-page-avatar-fallback">{initials}</span>}
                        <div className="profile-user-copy">
                            <h2>{fullName}</h2>
                            <p>{user?.email || "Email not provided"}</p>
                        </div>
                    </div>
                    <button type="button" className="profile-edit-button" aria-label="Edit profile">✎ <span>Edit</span></button>
                </section>

                <section className="profile-card profile-details" aria-labelledby="personal-details-title">
                    <h2 id="personal-details-title">Personal Details</h2>
                    <dl className="profile-details-grid">
                        <div><dt>First Name</dt><dd>{firstName || "Not provided"}</dd></div>
                        <div><dt>Last Name</dt><dd>{lastName || "Not provided"}</dd></div>
                        <div><dt>Email</dt><dd>{user?.email || "Not provided"}</dd></div>
                        <div><dt>Phone Number</dt><dd>{user?.mobileNumber ?? "Not provided"}</dd></div>
                        {user?.about && <div><dt>About</dt><dd>{user?.about ?? "Not provided"}</dd></div>}
                        {user?.profession && <div><dt>Profession</dt><dd>{user?.profession ?? "Not provided"}</dd></div>}
                        {user?.gender && <div><dt>Gender</dt><dd>{user?.gender ?? "Not provided"}</dd></div>}
                        {user?.dateOfBirth && <div><dt>Date Of Birth</dt><dd>{user?.dateOfBirth ?? "Not provided"}</dd></div>}
                    </dl>
                </section>
            </main>
        </div>
    );
}

export default Profile;
