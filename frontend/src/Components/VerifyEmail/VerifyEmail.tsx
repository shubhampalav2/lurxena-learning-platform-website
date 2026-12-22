import { useRef, useState, type ClipboardEvent, type FormEvent } from 'react'
import './VerifyEmail.css'

type VerifyEmailProps = {
    onBack: () => void,
    authType: 'login' | 'signup'
}

function VerifyEmail({ onBack, authType }: VerifyEmailProps) {
    const [code, setCode] = useState<string[]>(Array(6).fill(''))
    const inputRefs = useRef<Array<HTMLInputElement | null>>([])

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
                <button className="verify-email-submit" type="submit">{authType === "login" ? "Submit" :
                    "Verify and Register"}</button>
            </form>

            <div className="verify-email-actions">
                <button className="verify-email-back" type="button" onClick={onBack}>
                    <span aria-hidden="true">←</span> {authType === "login" ? "Back to login" :
                        "Back to signup"}
                </button>
                <button className="verify-email-resend" type="button">
                    <svg viewBox="0 0 16 16" aria-hidden="true">
                        <path d="M13.2 5.3A5.6 5.6 0 1 0 13.6 8M13.2 2.7v2.9h-2.9M8 4.7V8l2.1 1.3" />
                    </svg>
                    Resend it
                </button>
            </div>
        </section>
    )
}

export default VerifyEmail
