import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { usePopup } from '../context/PopupContext';
import { ArrowRight, Compass, ShieldCheck, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

const LoginPage = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const { showPopup } = usePopup();
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const response = await api.post('/auth/login', { username, password });
            localStorage.setItem('token', response.data.token);
            const role = response.data.role;
            localStorage.setItem('role', role); // Optional: store role if needed

            showPopup("Login successful", 'success');

            setTimeout(() => {
                if (role === 'ROLE_ADMIN' || role === 'ADMIN') {
                    navigate('/admin/dashboard', { replace: true });
                } else {
                    navigate('/search', { replace: true });
                }
            }, 1000);
        } catch (err) {
            let errorMsg = typeof err.response?.data === 'string'
                ? err.response.data
                : err.response?.data?.message || "Invalid credentials";

            // Remove "Error: " prefix if present for a cleaner UI
            if (errorMsg.startsWith("Error: ")) {
                errorMsg = errorMsg.replace("Error: ", "");
            }

            showPopup(errorMsg, 'error');
        }
    };

    return (
        <div className="auth-page auth-login-page">
            <aside className="auth-story-panel">
                <div className="auth-story-kicker"><Compass size={17} /> OPTIROUTE</div>
                <div className="auth-story-content">
                    <span className="auth-story-tag"><Sparkles size={14} /> YOUR JOURNEY, REIMAGINED</span>
                    <h1>Every great trip<br />starts with a <em>better route.</em></h1>
                    <p>Compare your options, find your pace, and make more of every journey.</p>
                    <div className="auth-route-preview"><span className="route-dot"/><span className="route-dash"/><span className="route-stop">One thoughtful plan can change the whole trip.</span></div>
                </div>
                <div className="auth-story-foot"><ShieldCheck size={16}/> A simpler way to plan travel</div>
            </aside>
            <section className="auth-panel">
                <div className="auth-panel-top"><span>Already planning?</span><Link to="/about-us">Discover OptiRoute <ArrowRight size={15}/></Link></div>
                <div className="auth-container auth-form-card">
                    <div className="auth-header"><span className="auth-step">WELCOME BACK</span>
                        <h2>Good to see you.</h2><p>Sign in to pick up where your next journey begins.</p>
                    </div>
                    <form onSubmit={handleLogin}>
                <div className="form-group">
                    <label htmlFor="login-email">Email address</label>
                    <input
                        id="login-email"
                        className="form-input"
                        type="email"
                        placeholder="you@example.com"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        required
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="login-password">Password</label>
                    <input
                        id="login-password"
                        className="form-input"
                        type="password"
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </div>

                <div className="auth-options"><span>Secure sign-in</span><Link to="/forgot-password">Forgot password?</Link></div>
                <button type="submit" className="btn-primary auth-submit">Sign in <ArrowRight size={17}/></button>
            </form>

            <div className="auth-footer">
                <p>New to OptiRoute? <Link to="/register">Create your account</Link></p>
            </div>
                </div>
                <div className="auth-legal">By continuing, you agree to use OptiRoute responsibly.</div>
            </section>
        </div>
    );
};

export default LoginPage;
