import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

const Navbar = () => {
    const { isAuthenticated, user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/products');
    };

    return (
        <nav className="navbar">
            <div className="navbar-container">
                <h2 className="navbar-brand">E-Commerce Lite</h2>
                <div className="navbar-links">
                    <NavLink
                        to="/products"
                        className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
                    >
                        Products
                    </NavLink>

                    {isAuthenticated && user?.role === 'admin' && (
                        <NavLink
                            to="/dashboard"
                            className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
                        >
                            Dashboard
                        </NavLink>
                    )}

                    {isAuthenticated ? (
                        <div className="nav-user">
                            <span className="username">
                                {user?.username} ({user?.role})
                            </span>
                            <button onClick={handleLogout} className="btn-logout">
                                Logout
                            </button>
                        </div>
                    ) : (
                        <NavLink
                            to="/login"
                            className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
                        >
                            Login
                        </NavLink>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
