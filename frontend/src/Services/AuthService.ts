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

export async function sendOTP(request: any) {
    return await authAxios.post("/send-otp", request).then((res) => res.data);
}

export async function signUP(request: any) {
    return await authAxios.post("/signup", request).then((res) => res.data);
}

export async function forgetPasswordLink(request: any) {
    return await authAxios.post("/forget-password-link", request).then((res) => res.data);
}

export async function resetPasswordAPI(request: { token: string; newPassword: string; conformPassword: string }) {
    return await authAxios.post("/reset-password", request).then((res) => res.data);
}
