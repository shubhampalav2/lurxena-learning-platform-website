import { authAxios } from "../api/apiClient";

export async function loginAPI(request: any) {
    return await authAxios.post("/login", request).then((res) => res.data);
}