import { useState } from 'react'
import signupImage from '../../assets/signupImg.png'
import VerifyEmail from '../../Components/VerifyEmail/VerifyEmail'
import { useForm } from "react-hook-form";
import { sendOTP } from '../../Services/AuthService';
import { toast } from 'react-toastify';
import ButtonLoader from '../../Components/ButtonLoader/ButtonLoader';
import { z } from "zod";
import { zodResolver } from '@hookform/resolvers/zod';
import RegexStore from '../../utils/Regex';
import "./Signup.css";

type Role = 'Student' | 'Instructor'

const Signup = () => {
    const searchParams = new URLSearchParams(location.search);
    const userRole: Role = searchParams.get('userRole') as Role || "Student";
    console.log("User Role is ", userRole);
    const [role, setRole] = useState<Role>(userRole)
    const [showPassword, setShowPassword] = useState(false)
    const [showConfirmPassword, setShowConfirmPassword] = useState(false)
    const [showEmailVerify, setShowEmailVerify] = useState<boolean>(false);
    const [formData, setFormData] = useState<any>({});

    const [loader, setLoader] = useState<boolean>(false);

    //creating a singup form schema
    const signupSchema = z.object({
        firstName: z.string().min(3, "First Name must contains at least 3 characters").max(50, "First Name cannot be more than 50 characters").regex(RegexStore.nameRegex, "Please enter valid First Name eg.Ajay"),
        lastName: z.string().min(3, "Last Name must contains at least 3 characters").max(50, "Last Name cannot be more than 50 characters").regex(RegexStore.nameRegex, "Please enter valid Last Name eg.Raj"),
        mobileNumber: z.string().min(1, "Mobile Number is required").regex(RegexStore.numberRegex, "Please enter valid mobile number"),
        email: z.string().min(1, "Email is required").regex(RegexStore.emailRegex, "Please enter valid email address eg. example@gmail.com"),
        password: z.string().min(1, "Password is required").max(12, "Password cannot be more than 12 characters").regex(RegexStore.passwordRegex, "Password must be at least 8 characters and include an uppercase letter, a lowercase letter, and a special character."),
        confirmPassword: z.string().min(1, "Confirm Password is required").max(12, "Confirm Password cannot be more than 12 characters").regex(RegexStore.passwordRegex, "Confirm Password must be at least 8 characters and include an uppercase letter, a lowercase letter, and a special character.")
    }).refine((data) => data.password === data.confirmPassword, {
        error: "Confirm Password and Password didn't match",
        path: ["confirmPassword"] //path of error field
    });

    const { register, reset, handleSubmit, formState: { errors } } = useForm({
        mode: "onChange",
        resolver: zodResolver(signupSchema)
    });

    async function submitForm(data: any) {
        setLoader(true);
        setFormData({ ...data, role });
        try {
            const payload = {
                email: data.email
            }
            const res = await sendOTP(payload);
            toast.success(res.message);
            setShowEmailVerify(true);
            reset();
        }
        catch (err: any) {
            toast.error(err?.response?.data?.message ?? "Something Went Wrong");
        }
        finally {
            setLoader(false);
        }

    }

    function onBack() {
        setShowEmailVerify(false);
    }

    return (
        <main className={showEmailVerify ? 'signup-layout signup-layout--verify' : 'signup-layout'}>
            {showEmailVerify ?
                <VerifyEmail onBack={onBack} authType="signup" formData={formData} /> :
                <>
                    <section className="signup-panel" aria-labelledby="signup-title">
                        <div className="signup-copy">
                            <h1 id="signup-title">Join the millions learning to code with Lurxena for free</h1>
                            <p className="signup-intro">Build skills for today, tomorrow, and beyond. <em>Education to future-proof your career.</em></p>

                            <div className="role-switch signup-role-switch" role="tablist" aria-label="Choose account type">
                                {(['Student', 'Instructor'] as Role[]).map((item) => (
                                    <button key={item} type="button" role="tab" aria-selected={role === item} className={role === item ? 'role-active' : ''} onClick={() => setRole(item)}>{item}</button>
                                ))}
                            </div>

                            <form className="signup-form" onSubmit={handleSubmit(submitForm)}>
                                <div className="signup-name-row">
                                    <label><span className="field-label">First Name <span>*</span></span><input type="text" placeholder="Enter first name" autoComplete="off" {...register("firstName")} />
                                        <span className="err-msg">{errors?.firstName?.message ?? ''}</span></label>
                                    <label><span className="field-label">Last Name <span>*</span></span><input type="text" placeholder="Enter last name" autoComplete="off" {...register("lastName")} />
                                        <span className="err-msg">{errors?.lastName?.message ?? ''}</span></label>
                                </div>
                                <label><span className="field-label">Email Address <span>*</span></span><input type="email" placeholder="Enter email address" autoComplete="off" {...register("email")} />
                                    <span className="err-msg">{errors?.email?.message ?? ''}</span></label>
                                <label><span className="field-label">Phone Number <span>*</span></span><input type="tel" placeholder="Enter contact number" autoComplete="off" maxLength={10} {...register("mobileNumber")} />
                                    <span className="err-msg">{errors?.mobileNumber?.message ?? ''}</span></label>
                                <div className="signup-name-row">
                                    <label><span className="field-label">Create Password <span>*</span><span className="password-info" title="Use at least 8 characters" aria-label="Use at least 8 characters">i</span></span><span className="password-field"><input type={showPassword ? 'text' : 'password'} placeholder="Enter Password" autoComplete="off" {...register("password")} /><button className="eye-button" type="button" aria-label={showPassword ? 'Hide password' : 'Show password'} onClick={() => setShowPassword(!showPassword)}><EyeIcon crossed={showPassword} /></button></span>
                                        <span className="err-msg">{errors?.password?.message ?? ''}</span></label>
                                    <label><span className="field-label">Confirm Password <span>*</span></span><span className="password-field"><input type={showConfirmPassword ? 'text' : 'password'} placeholder="Enter Password" autoComplete="off" {...register("confirmPassword")} /><button className="eye-button" type="button" aria-label={showConfirmPassword ? 'Hide password' : 'Show password'} onClick={() => setShowConfirmPassword(!showConfirmPassword)}><EyeIcon crossed={showConfirmPassword} /></button></span>
                                        <span className="err-msg">{errors?.confirmPassword?.message ?? ''}</span></label>
                                </div>
                                <button className={`submit-button signup-submit ${loader ? "common-disabled-button" : ""}`} type="submit" disabled={loader}>{loader ? <ButtonLoader /> : "Create Account"}</button>
                            </form>
                        </div>
                    </section>

                    <section className="signup-visual" aria-label="Students learning together">
                        <div className="signup-photo"><img src={signupImage} alt="Three students learning together around a tablet" /></div>
                        <div className="mesh-decoration" aria-hidden="true" />
                    </section>
                </>}
        </main>
    )
}

function EyeIcon({ crossed }: { crossed: boolean }) {
    return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2.5 12s3.3-6 9.5-6 9.5 6 9.5 6-3.3 6-9.5 6-9.5-6-9.5-6Z" /><circle cx="12" cy="12" r="2.6" />{crossed && <path d="m4 4 16 16" />}</svg>
}

export default Signup
