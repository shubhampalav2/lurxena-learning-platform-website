import { useState } from 'react'
import { Link } from 'react-router-dom'
import './ForgetPassword.css'
import RegexStore from '../../utils/Regex'
import ButtonLoader from '../ButtonLoader/ButtonLoader'
import { forgetPasswordLink } from '../../Services/AuthService'
import { toast } from 'react-toastify'

function ForgetPassword() {
    const [email, setEmail] = useState('')
    const [submittedEmail, setSubmittedEmail] = useState('')
    const [emailError, setEmailError] = useState('')


    //created a state variable for loading
    const [loading, setLoading] = useState<boolean>(false);

    function handleSubmit(event: any) {
        event.preventDefault()
        const normalizedEmail = email.trim()
        if (!RegexStore.emailRegex.test(normalizedEmail)) {
            setEmailError('Please enter a valid email address.')
            return
        }

        setEmailError('');
        forgetPassword(normalizedEmail);


    }

    async function forgetPassword(normalizedEmail: string) {
        setLoading(true);
        const payload = {
            email: normalizedEmail
        };
        try {
            const res = await forgetPasswordLink(payload);
            toast.success(res.message);
            setSubmittedEmail(normalizedEmail);
        }
        catch (err: any) {
            toast.error(err?.response?.data?.message ?? "Something Went Wrong");
        }
        finally {
            setLoading(false);
        }
    }

    return (
        <main className="forgot-password-page">
            <section className="forgot-password-card" aria-labelledby="forgot-password-title">
                {submittedEmail ? (
                    <>
                        <h1 id="forgot-password-title">Check email</h1>
                        <p className="forgot-password-description">
                            We have sent the reset email to
                            <span className="forgot-password-email">{submittedEmail}</span>
                        </p>
                        <button className={`forgot-password-submit ${loading ? "common-disabled-button" : ""}`} type="button" onClick={() => forgetPassword(submittedEmail)} disabled={loading}>
                            {loading ? <ButtonLoader /> : "Resend Email"}
                        </button>
                        <Link className="forgot-password-back" to="/login">
                            <span aria-hidden="true">←</span> Back To Login
                        </Link>
                    </>
                ) : (
                    <>
                        <h1 id="forgot-password-title">Reset your password</h1>
                        <p className="forgot-password-description">
                            Have no fear. We'll email you instructions to reset your password.
                        </p>
                        <form className="forgot-password-form" onSubmit={handleSubmit} noValidate>
                            <label htmlFor="forgot-password-email">Email Address <span aria-hidden="true">*</span></label>
                            <input
                                id="forgot-password-email"
                                type="email"
                                autoComplete="email"
                                placeholder="Enter email address"
                                value={email}
                                aria-invalid={Boolean(emailError)}
                                aria-describedby={emailError ? 'forgot-password-error' : undefined}
                                onChange={(event) => {
                                    setEmail(event.target.value)
                                    if (emailError) setEmailError('')
                                }}
                            />
                            {emailError && <span className="forgot-password-error" id="forgot-password-error">{emailError}</span>}
                            <button className={`forgot-password-submit ${loading ? "common-disabled-button" : ""}`} type="submit" disabled={loading}>{loading ? <ButtonLoader /> : "Submit"}</button>
                        </form>
                        <Link className='forgot-password-back' to="/login" aria-disabled={loading}>
                            <span aria-hidden="true">←</span> Back To Login
                        </Link>
                    </>
                )}
            </section>
        </main>
    )
}

export default ForgetPassword
