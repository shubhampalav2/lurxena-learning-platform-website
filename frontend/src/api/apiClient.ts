import axios from "axios";

const authAxios = axios.create({
    baseURL: "https://lurxena-learning-platform-website.onrender.com/api/v1/auth",
    headers: {
        "Accept": "application/json",
        "clientId": "TE01203"
    }
});


export { authAxios };