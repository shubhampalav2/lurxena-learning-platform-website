import { authAxios } from "../api/apiClient";

export async function loginAPI(request: any) {
    return await authAxios.post("/login", request).then((res) => res.data);
}

export async function verifyOTP(request: any) {
    return await authAxios.post("/verify-otp", request).then((res) => res.data);
}

export async function resendOTP(request: any) {
    return await authAxios.post("/resend-otp", request).then((res) => res.data);
}