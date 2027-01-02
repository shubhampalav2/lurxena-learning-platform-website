import { useState, useEffect } from "react"
import { getAuthToken, getUserDetails, USER_DETAILS_UPDATED } from "../utils/Storage"

function readUser() {
    try {
        const data = getUserDetails();
        return data ? JSON.parse(data) : {};
    } catch {
        return {};
    }
}

const useAuth = () => {
    const token = getAuthToken();

    const [user, setUser] = useState<any>(readUser);

    useEffect(() => {
        const syncUser = (event: Event) => {
            const data = event instanceof CustomEvent ? event.detail : getUserDetails();
            try {
                setUser(typeof data === "string" ? JSON.parse(data) : data ?? {});
            } catch {
                setUser({});
            }
        };

        window.addEventListener(USER_DETAILS_UPDATED, syncUser);
        window.addEventListener("storage", syncUser);
        return () => {
            window.removeEventListener(USER_DETAILS_UPDATED, syncUser);
            window.removeEventListener("storage", syncUser);
        };
    }, []);


    return {
        logged: !!token,
        token,
        user
    };
}

export default useAuth;
