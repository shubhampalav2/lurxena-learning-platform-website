import './PageLoader.css'

type PageLoaderProps = {
    /** Text announced to assistive technology while the page is loading. */
    label?: string
}

function PageLoader({ label = 'Loading page' }: PageLoaderProps) {
    return (
        <div className="page-loader" role="status" aria-live="polite" aria-label={label}>
            <span className="page-loader__spinner" aria-hidden="true" />
            <span className="page-loader__label">{label}</span>
        </div>
    )
}

export default PageLoader
