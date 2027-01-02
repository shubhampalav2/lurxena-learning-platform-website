import { useRef, useState, type ClipboardEvent, type FormEvent, useEffect } from 'react';
import { resendOTP, signUP, verifyOTP } from '../../Services/AuthService';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import ButtonLoader from '../ButtonLoader/ButtonLoader';
import './VerifyEmail.css'

type VerifyEmailProps = {
    onBack: () => void,
    authType: 'login' | 'signup',
    formData: any
}

function VerifyEmail({ onBack, authType, formData }: VerifyEmailProps) {
    const [code, setCode] = useState<string[]>(Array(6).fill(''))
    const inputRefs = useRef<Array<HTMLInputElement | null>>([])

    const navigate = useNavigate();

    //created a state variable for resend timer
    const [resendTimer, setResendTimer] = useState<number>(120);

    //created a state variable for loader
    const [loader, setLoader] = useState({
        resendLoader: false,
        verifyLoader: false
    });

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [])

    useEffect(() => {
        if (resendTimer > 0) {
            const interval = setInterval(() => {
                setResendTimer((count) => count - 1);
            }, 1000);

            return () => {
                clearInterval(interval);
            }
        }

    }, [resendTimer]);

    function updateDigit(index: number, value: string) {
        const digit = value.replace(/\D/g, '').slice(-1)
        setCode((currentCode) => currentCode.map((current, position) => position === index ? digit : current))

        if (digit && index < inputRefs.current.length - 1) {
            inputRefs.current[index + 1]?.focus()
        }
    }

    function handlePaste(event: ClipboardEvent<HTMLInputElement>) {
        event.preventDefault()
        const pastedCode = event.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6)
        setCode(Array.from({ length: 6 }, (_, index) => pastedCode[index] ?? ''))
        inputRefs.current[Math.min(pastedCode.length, 5)]?.focus()
    }

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault()
        if (loader.verifyLoader || loader.resendLoader || code.some((digit) => !digit)) return
        if (authType === 'login') verifyOtpHandler()
        else signUpHandler()
    }

    /** Verify OTP API Integration */
    async function verifyOtpHandler() {
        if (loader.verifyLoader) return
        setLoader((current) => ({ ...current, verifyLoader: true }));
        const otp = code.join("");
        const payload = {
            otp,
            email: formData.email
        }
        try {
            const res = await verifyOTP(payload);
            toast.success(res.message);
            localStorage.setItem("authToken", res.authToken);
            localStorage.setItem("userDetails", JSON.stringify(res.user));
            navigate("/profile");
        }
        catch (err: any) {
            toast.error(err?.response?.data?.message ?? "Something Went Wrong");
        }
        finally {
            setLoader((current) => ({ ...current, verifyLoader: false }));
        }
    }

    /** Signup API Integration */
    async function signUpHandler() {
        setLoader((current) => ({ ...current, verifyLoader: true }));
        const otp = code.join("");
        const payload = {
            ...formData,
            otp
        }

        try {
            const res = await signUP(payload);
            toast.success(res.message);
            localStorage.setItem("authToken", res.authToken);
            localStorage.setItem("userDetails", JSON.stringify(res.user));
            navigate("/profile");
        }
        catch (err: any) {
            toast.error(err?.response?.data?.message ?? "Something Went Wrong");
        }
        finally {
            setLoader((current) => ({ ...current, verifyLoader: false }));
        }

    }

    /**Resend OTP API Integration */
    async function resendHandler() {
        setResendTimer(120);
        setLoader((current) => ({ ...current, resendLoader: true }));
        const payload = {
            email: formData.email
        }
        try {
            const res = await resendOTP(payload);
            toast.success(res.message);
            setCode(Array(6).fill(""));
        }
        catch (err: any) {
            toast.error(err?.response?.data?.message ?? "Something Went Wrong", {
                autoClose: 8000 //8 seconds
            });
        }
        finally {
            setLoader((current) => ({ ...current, resendLoader: false }));
        }

    }

    return (
        <section className="verify-email" aria-labelledby="verify-email-title">
            <h1 id="verify-email-title">Verify email</h1>
            <p>A verification code has been sent to you. Enter the code below</p>

            <form onSubmit={handleSubmit}>
                <div className="verify-email-code" role="group" aria-label="Verification code">
                    {code.map((digit, index) => (
                        <input
                            key={index}
                            ref={(element) => { inputRefs.current[index] = element }}
                            aria-label={`Verification digit ${index + 1}`}
                            autoComplete={index === 0 ? 'one-time-code' : 'off'}
                            inputMode="numeric"
                            maxLength={1}
                            pattern="[0-9]"
                            placeholder="-"
                            required
                            type="text"
                            value={digit}
                            onChange={(event) => updateDigit(index, event.target.value)}
                            onKeyDown={(event) => {
                                if (event.key === 'Backspace' && !digit && index > 0) {
                                    inputRefs.current[index - 1]?.focus()
                                }
                            }}
                            onPaste={handlePaste}
                        />
                    ))}
                </div>
                <button className={`verify-email-submit ${loader.resendLoader || loader.verifyLoader ? "common-disabled-button" : ""}`} type="submit" disabled={loader.resendLoader || loader.verifyLoader} aria-busy={loader.verifyLoader}>
                    {loader.verifyLoader ? <ButtonLoader label="Verifying OTP" size="small" /> : authType === "login" ? "Submit" : "Verify and Register"}
                </button>
            </form>

            <div className="verify-email-actions">
                <button className="verify-email-back" type="button" onClick={onBack} disabled={loader.resendLoader || loader.verifyLoader}>
                    <span aria-hidden="true">←</span> {authType === "login" ? "Back to login" :
                        "Back to signup"}
                </button>
                {resendTimer > 0 ? <span className='resend-text'>You can resend the OTP in {resendTimer} seconds</span> :
                    <button className="verify-email-resend" type="button" onClick={resendHandler} disabled={loader.resendLoader || loader.verifyLoader}>
                        <svg viewBox="0 0 16 16" aria-hidden="true">
                            <path d="M13.2 5.3A5.6 5.6 0 1 0 13.6 8M13.2 2.7v2.9h-2.9M8 4.7V8l2.1 1.3" />
                        </svg>
                        Resend it
                    </button>}
            </div>
        </section>
    )
}

export default VerifyEmail;
