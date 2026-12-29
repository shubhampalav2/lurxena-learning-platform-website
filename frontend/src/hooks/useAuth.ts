import { useState, useEffect } from "react"
import { getAuthToken, getUserDetails } from "../utils/Storage"
const useAuth = () => {
    const token = getAuthToken();

    const [user, SetUser] = useState<any>({});

    useEffect(() => {
        try {
            const data = getUserDetails();
            SetUser(data ? JSON.parse(data) : {});
        }
        catch (err: any) {
            SetUser({});
        }
    }, []);


    return {
        logged: !!token,
        token,
        user
    };
}

export default useAuth;