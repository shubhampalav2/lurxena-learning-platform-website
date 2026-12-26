import './ButtonLoader.css'

type ButtonLoaderProps = {
    /** Accessible status text announced while the button action is running. */
    label?: string
    /** Spinner size. Defaults to the standard button size. */
    size?: 'small' | 'medium' | 'large'
}

function ButtonLoader({ label = 'Loading', size = 'medium' }: ButtonLoaderProps) {
    return (
        <span className={`button-loader button-loader--${size}`} role="status" aria-label={label}>
            <span className="button-loader__spinner" aria-hidden="true" />
            <span className="button-loader__label">{label}</span>
        </span>
    )
}

export default ButtonLoader
