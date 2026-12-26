import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { toast } from 'react-toastify'
import RegexStore from '../../utils/Regex'
import { resetPasswordAPI } from '../../Services/AuthService'
import ButtonLoader from '../../Components/ButtonLoader/ButtonLoader'
import './ResetPassword.css'

const resetPasswordSchema = z.object({
    newPassword: z.string()
        .min(1, 'New Password is required')
        .max(12, 'Password cannot be more than 12 characters')
        .regex(RegexStore.passwordRegex, 'Password must be at least 8 characters and include an uppercase letter, a lowercase letter, and a special character.'),
    conformPassword: z.string()
        .min(1, 'Confirm Password is required')
        .max(12, 'Password cannot be more than 12 characters')
        .regex(RegexStore.passwordRegex, 'Confirm Password must be at least 8 characters and include an uppercase letter, a lowercase letter, and a special character.')
}).refine((values) => values.newPassword === values.conformPassword, {
    message: "Passwords don't match",
    path: ['conformPassword']
})

type ResetPasswordFormData = z.infer<typeof resetPasswordSchema>

function ResetPassword() {
    const { token } = useParams<{ token: string }>()
    const navigate = useNavigate()
    const [showNewPassword, setShowNewPassword] = useState(false)
    const [showConfirmPassword, setShowConfirmPassword] = useState(false)
    const [loading, setLoading] = useState(false)
    const { register, handleSubmit, reset, formState: { errors } } = useForm<ResetPasswordFormData>({
        mode: 'onChange',
        resolver: zodResolver(resetPasswordSchema)
    })

    async function submitForm(data: ResetPasswordFormData) {
        if (!token) {
            toast.error('This password reset link is invalid.')
            return
        }

        setLoading(true)
        try {
            const response = await resetPasswordAPI({
                token,
                ...data
            })
            toast.success(response?.message ?? 'Password reset successfully.')
            reset()
            navigate('/login')
        } catch (error: any) {
            toast.error(error?.response?.data?.message ?? 'Something went wrong. Please try again.')
        } finally {
            setLoading(false)
        }
    }

    return (
        <main className="reset-password-page">
            <section className="reset-password-card" aria-labelledby="reset-password-title">
                <h1 id="reset-password-title">Choose new password</h1>
                <p className="reset-password-description">Almost done. Enter your new password and you're all set.</p>

                <form className="reset-password-form" onSubmit={handleSubmit(submitForm)} noValidate>
                    <label htmlFor="newPassword">New Password <span aria-hidden="true">*</span></label>
                    <div className={`reset-password-input-wrap${errors.newPassword ? ' has-error' : ''}`}>
                        <input
                            id="newPassword"
                            type={showNewPassword ? 'text' : 'password'}
                            placeholder="Enter Password"
                            autoComplete="new-password"
                            aria-invalid={Boolean(errors.newPassword)}
                            aria-describedby={errors.newPassword ? 'newPassword-error' : undefined}
                            {...register('newPassword')}
                        />
                        <button type="button" className="reset-password-eye" aria-label={showNewPassword ? 'Hide new password' : 'Show new password'} onClick={() => setShowNewPassword((visible) => !visible)}>
                            <EyeIcon crossed={showNewPassword} />
                        </button>
                    </div>
                    {errors.newPassword && <span className="reset-password-error" id="newPassword-error">{errors.newPassword.message}</span>}

                    <label htmlFor="conformPassword">Confirm New Password <span aria-hidden="true">*</span></label>
                    <div className={`reset-password-input-wrap${errors.conformPassword ? ' has-error' : ''}`}>
                        <input
                            id="conformPassword"
                            type={showConfirmPassword ? 'text' : 'password'}
                            placeholder="Confirm Password"
                            autoComplete="new-password"
                            aria-invalid={Boolean(errors.conformPassword)}
                            aria-describedby={errors.conformPassword ? 'conformPassword-error' : undefined}
                            {...register('conformPassword')}
                        />
                        <button type="button" className="reset-password-eye" aria-label={showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'} onClick={() => setShowConfirmPassword((visible) => !visible)}>
                            <EyeIcon crossed={showConfirmPassword} />
                        </button>
                    </div>
                    {errors.conformPassword && <span className="reset-password-error" id="conformPassword-error">{errors.conformPassword.message}</span>}

                    <button className="reset-password-submit" type="submit" disabled={loading} aria-busy={loading}>
                        {loading ? <ButtonLoader label="Resetting password" size="small" /> : 'Reset Password'}
                    </button>
                </form>

                <Link className="reset-password-back" to="/login"><span aria-hidden="true">←</span> Back To Login</Link>
            </section>
        </main>
    )
}

function EyeIcon({ crossed }: { crossed: boolean }) {
    return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2.5 12s3.3-6 9.5-6 9.5 6 9.5 6-3.3 6-9.5 6-9.5-6-9.5-6Z" /><circle cx="12" cy="12" r="2.6" />{crossed && <path d="m4 4 16 16" />}</svg>
}

export default ResetPassword
