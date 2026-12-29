import { useEffect, useRef, useState } from 'react'
import { NavLink, useLocation, useNavigate } from 'react-router-dom'
import { courses } from '../data/courses'
import useAuth from '../hooks/useAuth'

const Header = () => {
    const navigate = useNavigate()
    const { pathname } = useLocation()
    const [menuOpen, setMenuOpen] = useState(false)
    const [catalogOpen, setCatalogOpen] = useState(false)
    const { logged: isLoggedIn, user } = useAuth();
    const [profileOpen, setProfileOpen] = useState(false)
    const profileMenuRef = useRef<HTMLDivElement>(null)
    const logged = isLoggedIn

    useEffect(() => {
        if (!profileOpen) return

        const closeOnOutsideClick = (event: PointerEvent) => {
            if (event.target instanceof Node && !profileMenuRef.current?.contains(event.target)) {
                setProfileOpen(false)
            }
        }
        const closeOnEscape = (event: KeyboardEvent) => {
            if (event.key === 'Escape') setProfileOpen(false)
        }

        document.addEventListener('pointerdown', closeOnOutsideClick)
        document.addEventListener('keydown', closeOnEscape)
        return () => {
            document.removeEventListener('pointerdown', closeOnOutsideClick)
            document.removeEventListener('keydown', closeOnEscape)
        }
    }, [profileOpen])

    const closeMenu = () => {
        setMenuOpen(false)
        setCatalogOpen(false)
    }
    const catalogActive = pathname.startsWith('/catalog')
    const logout = () => {
        localStorage.clear()
        setProfileOpen(false)
        closeMenu()
        navigate('/', { replace: true })
    }

    return (
        <header className="topbar">
            <NavLink className="brand" to="/" aria-label="Lurxena home" onClick={closeMenu}>
                <span className="brand-mark">L</span><span>Lurxena</span>
            </NavLink>
            <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} id="primary-navigation" aria-label="Main navigation">
                <NavLink to="/" end className={({ isActive }) => isActive ? 'active' : ''} onClick={closeMenu}>Home</NavLink>
                <div className="catalog-control">
                    <button type="button" className={catalogActive ? 'catalog-trigger active' : 'catalog-trigger'} aria-expanded={catalogOpen} aria-controls="catalog-dropdown" onClick={() => setCatalogOpen(!catalogOpen)}>
                        Catalog <span className={catalogOpen ? 'chevron is-rotated' : 'chevron'}>⌄</span>
                    </button>
                    {catalogOpen && <div className="catalog-dropdown" id="catalog-dropdown">
                        <NavLink to="/catalog" className="catalog-all-link" onClick={closeMenu}>Browse all courses <span aria-hidden="true">→</span></NavLink>
                        <div className="catalog-course-list">
                            {courses.map((course) => <NavLink key={course.slug} to={'/catalog/' + course.slug} onClick={closeMenu}>{course.title}</NavLink>)}
                        </div>
                    </div>}
                </div>
                <NavLink to="/about" className={({ isActive }) => isActive ? 'active' : ''} onClick={closeMenu}>About us</NavLink>
                <NavLink to="/contact" className={({ isActive }) => isActive ? 'active' : ''} onClick={closeMenu}>Contact us</NavLink>
            </nav>
            <div className="nav-actions">
                {logged && <button className="icon-button cart-button" aria-label="Shopping cart"><svg viewBox="0 0 24 24"><path d="M3 4h2l2.1 11.1a2 2 0 0 0 2 1.6h8.6a2 2 0 0 0 1.9-1.5L21 8H6" /><circle cx="9.5" cy="20" r="1" /><circle cx="18" cy="20" r="1" /></svg></button>}
                {logged && <div className="profile-menu" ref={profileMenuRef}>
                    <button type="button" className="profile-trigger" aria-label="Open profile menu" aria-expanded={profileOpen} aria-controls="profile-dropdown" onClick={() => setProfileOpen(!profileOpen)}>
                        <img className="profile-avatar" src={user.image} alt="profile image" /><span className="profile-chevron" aria-hidden="true">⌄</span>
                    </button>
                    {profileOpen && <div className="profile-dropdown" id="profile-dropdown">
                        <NavLink to="/profile" onClick={() => { setProfileOpen(false); closeMenu() }}>Settings</NavLink>
                        <button type="button" onClick={logout}>Logout</button>
                    </div>}
                </div>}
                {!logged && <button className="nav-login" onClick={() => { closeMenu(); navigate('/login') }}>Login</button>}
                {!logged && <button className="nav-signup" onClick={() => { closeMenu(); navigate('/signup') }}>Sign up</button>}
                <button className="menu-toggle" type="button" aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={menuOpen} aria-controls="primary-navigation" onClick={() => { setMenuOpen(!menuOpen); setCatalogOpen(false) }}>
                    <span /><span /><span />
                </button>
            </div>
        </header>
    )
}

export default Header
