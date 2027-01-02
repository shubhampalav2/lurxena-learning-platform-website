const USER_DETAILS_UPDATED = "user-details-updated";

export function getAuthToken() {
    return localStorage.getItem("authToken");
}

export function getUserDetails() {
    return localStorage.getItem("userDetails");
}

export function setUserDetails(user: unknown) {
    const serializedUser = JSON.stringify(user);
    localStorage.setItem("userDetails", serializedUser);
    window.dispatchEvent(new CustomEvent(USER_DETAILS_UPDATED, { detail: serializedUser }));
}

export { USER_DETAILS_UPDATED };
