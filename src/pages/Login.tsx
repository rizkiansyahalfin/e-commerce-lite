import { useState, useCallback } from 'react';
import type { FormEvent } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

const Login = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const { login, isAuthenticated } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    // Get the page the user was trying to access before login
    const from = (location.state as any)?.from?.pathname || '/dashboard';

    // Redirect if already authenticated
    if (isAuthenticated) {
        navigate(from, { replace: true });
    }

    const handleSubmit = useCallback((e: FormEvent) => {
        e.preventDefault();
        login(username, password);

        // Navigate after login
        setTimeout(() => {
            navigate(from, { replace: true });
        }, 100);
    }, [username, password, login, navigate, from]);

    return (
        <div className="container">
            <div className="login-container">
                <h1>Login</h1>
                <div className="login-hint">
                    <p><strong>Admin:</strong> username: admin, password: admin</p>
                    <p><strong>User:</strong> any other credentials</p>
                </div>
                <form onSubmit={handleSubmit} className="login-form">
                    <div className="form-group">
                        <label htmlFor="username">Username:</label>
                        <input
                            type="text"
                            id="username"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="password">Password:</label>
                        <input
                            type="password"
                            id="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>
                    <button type="submit" className="btn-primary">
                        Login
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Login;
