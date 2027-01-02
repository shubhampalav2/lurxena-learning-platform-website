import { useState } from "react";
import { useNavigate } from "react-router-dom";
import VerifyEmail from "../../Components/VerifyEmail/VerifyEmail";
import { loginAPI } from "../../Services/AuthService";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import RegexStore from "../../utils/Regex";
import ButtonLoader from "../../Components/ButtonLoader/ButtonLoader";
import "./Login.css";

function Auth() {

    type Role = 'Student' | 'Instructor' | 'Admin'

    //Defining a zod login schema
    const loginSchema = z.object({
        email: z.string().min(1, "Email is required").regex(RegexStore.emailRegex, "Please enter a valid email address (e.g., example@gmail.com)."),
        password: z.string().min(1, "Password is required").regex(RegexStore.passwordRegex, "Password must be at least 8 characters long and include at least one uppercase letter, one lowercase letter, and one special character.")
    })

    const { register, reset, handleSubmit, formState: { errors } } = useForm({
        mode: "onChange",
        resolver: zodResolver(loginSchema)
    });

    const navigate = useNavigate();
    const [role, setRole] = useState<Role>('Student');
    const [showPassword, setShowPassword] = useState(false);

    const [formData, setFormData] = useState<any>({});

    //created a state variable for showing email verify screen
    const [showEmailVerify, setShowEmailVerify] = useState<boolean>(false);
    const [loading, setLoading] = useState<boolean>(false);


    async function submitForm(data: any) {
        setLoading(true);
        const payload = {
            role,
            ...data
        }
        setFormData(data);
        try {
            const res = await loginAPI(payload);
            toast.success(res.message ?? "OTP has been sent to your registered email address");
            reset();
            setShowEmailVerify(true);
        }
        catch (err: any) {
            toast.error(err?.response?.data?.message ?? "Something Went Wrong", {
                autoClose: 8000 //8 seconds
            });
        }
        finally {
            setLoading(false);
        }
    }

    return (
        <main className={showEmailVerify ? "auth-layout auth-layout--verify" : "auth-layout"} id="home">
            {
                showEmailVerify ?
                    // Email Verification Screen shown after Login Form
                    <VerifyEmail onBack={() => setShowEmailVerify(false)} authType="login" formData={formData} /> :
                    // Login Form Flow
                    <>
                        <section className="auth-panel" aria-labelledby="auth-title">
                            <div className="auth-copy">
                                <h1 id="auth-title">Welcome Back</h1>
                                <p className="intro">Build skills for today, tomorrow, and beyond. <em>Education<br className="desktop-break" /> to future-proof your career.</em></p>

                                <div className="role-switch" role="tablist" aria-label="Choose account type">
                                    {(['Student', 'Instructor', 'Admin'] as Role[]).map((item) => (
                                        <button key={item} role="tab" aria-selected={role === item} className={role === item ? 'role-active' : ''} onClick={() => { setRole(item) }}>
                                            {item}
                                        </button>
                                    ))}
                                </div>

                                <form className="auth-form" onSubmit={handleSubmit(submitForm)}>
                                    <label><span className="field-label">Email Address <span>*</span></span><input type="email" placeholder="Enter email address" autoComplete="off" {...register("email")} /><span className="err-msg">{errors.email?.message ?? ''}</span></label>
                                    <label><span className="field-label">Password <span>*</span></span><span className="password-field"><input type={showPassword ? 'text' : 'password'} placeholder="Enter Password" {...register("password")} /><button className="eye-button" type="button" aria-label={showPassword ? 'Hide password' : 'Show password'} onClick={() => setShowPassword(!showPassword)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2.5 12s3.3-6 9.5-6 9.5 6 9.5 6-3.3 6-9.5 6-9.5-6-9.5-6Z" /><circle cx="12" cy="12" r="2.6" />{showPassword && <path d="m4 4 16 16" className="eye-slash" />}</svg></button></span><span className="err-msg">{errors.password?.message ?? ''}</span></label>
                                    <button className={`forgot-button ${loading ? "common-disabled-button" : ''}`} type="button" disabled={loading} onClick={() => navigate("/forget-password")}>Forgot password</button>
                                    <button className={`submit-button ${loading ? "common-disabled-button" : ''}`} type="submit" disabled={loading}>{loading ? <ButtonLoader /> : "Sign in"}</button>
                                </form>
                                <p className="mode-hint">New to Lurxena?<button className={`${loading ? "common-disabled-button" : ''}`} onClick={() => navigate('/signup')} disabled={loading}>Create an account</button></p>
                            </div>
                        </section>

                        <section className="visual-panel" aria-label="Student learning with a tablet">
                            <div className="photo-frame">
                                <img src="https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=1100&q=85" alt="Student smiling as she studies with a tablet" />
                            </div>
                            <div className="mesh-decoration" aria-hidden="true" />
                            <div className="visual-caption"><span className="caption-dot" /> Learning that moves you forward <span>→</span></div>
                        </section>
                    </>
            }

        </main>
    )
}

export default Auth;
