import axios from "axios";

const authAxios = axios.create({
    baseURL: "https://lurxena-learning-platform-website-y.vercel.app/api/v1/auth",
    headers: {
        "Accept": "application/json",
    }
});


export { authAxios };