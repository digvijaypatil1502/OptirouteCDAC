import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { usePopup } from '../context/PopupContext';
import { ArrowRight, Compass, ShieldCheck, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

const Register = () => {
    const [formData, setFormData] = useState({
        username: '',
        password: '',
        email: '',
        mobileNumber: '',
        securityQuestion: '',
        securityAnswer: ''
    });
    const { showPopup } = usePopup();
    const navigate = useNavigate();

    const securityQuestions = [
        "What was your first pet?",
        "What is your mother's maiden name?",
        "What city were you born in?",
        "What is your favorite book?",
        "What is the name of your first school?"
    ];

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const validate = () => {
        const { email, mobileNumber, password } = formData;

        // Email Validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) return "Invalid email format";

        // Mobile Number Validation
        if (!/^\d{10}$/.test(mobileNumber)) return "Mobile number must be 10 digits";

        // Password Validation (Alphanumeric)
        const passwordRegex = /^(?=.*[a-zA-Z])(?=.*[0-9])[a-zA-Z0-9]+$/;
        if (!passwordRegex.test(password)) return "Password must be alphanumeric";

        return null;
    };

    const handleRegister = async (e) => {
        e.preventDefault();
        const validationError = validate();
        if (validationError) {
            showPopup(validationError, 'error');
            return;
        }

        try {
            await api.post('/auth/register', formData);
            showPopup("Registration successful", 'success');
            setTimeout(() => navigate('/login'), 2000);
        } catch (err) {
            let errorMsg = typeof err.response?.data === 'string'
                ? err.response.data
                : err.response?.data?.message || "Registration failed";

            if (errorMsg.startsWith("Error: ")) {
                errorMsg = errorMsg.replace("Error: ", "");
            }

            showPopup(errorMsg, 'error');
        }
    };

    return (
        <div className="auth-page auth-register-page">
            <aside className="auth-story-panel">
                <div className="auth-story-kicker"><Compass size={17} /> OPTIROUTE</div>
                <div className="auth-story-content">
                    <span className="auth-story-tag"><Sparkles size={14} /> MAKE ROOM FOR THE JOURNEY</span>
                    <h1>Travel plans<br />that feel like <em>you.</em></h1>
                    <p>Create your account and bring your routes, bookings, and travel details together.</p>
                    <div className="auth-benefit-list"><span><i>01</i> Compare journeys your way</span><span><i>02</i> Keep your trips in one place</span><span><i>03</i> Get going in a few moments</span></div>
                </div>
                <div className="auth-story-foot"><ShieldCheck size={16}/> Your account, your travel workspace</div>
            </aside>
            <section className="auth-panel">
                <div className="auth-panel-top"><span>Already have an account?</span><Link to="/login">Sign in <ArrowRight size={15}/></Link></div>
                <div className="auth-container auth-form-card register-card">
                    <div className="auth-header"><span className="auth-step">LET’S GET YOU MOVING</span>
                        <h2>Create your account</h2><p>A few details now. Better-planned journeys ahead.</p>
                    </div>
                    <form onSubmit={handleRegister} className="register-form-grid">
                <div className="form-group">
                    <label htmlFor="register-username">Your name</label>
                    <input id="register-username" className="form-input" type="text" name="username" placeholder="How should we address you?" value={formData.username} onChange={handleChange} required />
                </div>
                <div className="form-group">
                    <label htmlFor="register-email">Email address</label>
                    <input id="register-email" className="form-input" type="email" name="email" placeholder="you@example.com" value={formData.email} onChange={handleChange} required />
                </div>
                <div className="form-group">
                    <label htmlFor="register-password">Password</label>
                    <input id="register-password" className="form-input" type="password" name="password" placeholder="Letters and numbers" value={formData.password} onChange={handleChange} required />
                </div>
                <div className="form-group">
                    <label htmlFor="register-mobile">Mobile number</label>
                    <input id="register-mobile" className="form-input" type="tel" name="mobileNumber" placeholder="10-digit mobile number" value={formData.mobileNumber} onChange={handleChange} required />
                </div>
                <div className="form-group register-wide">
                    <label htmlFor="register-question">Account recovery question</label>
                    <select id="register-question" className="form-select" name="securityQuestion" value={formData.securityQuestion} onChange={handleChange} required>
                        <option value="">Select a question</option>
                        {securityQuestions.map((q, index) => (
                            <option key={index} value={q}>{q}</option>
                        ))}
                    </select>
                </div>
                <div className="form-group register-wide">
                    <label htmlFor="register-answer">Your answer</label>
                    <input id="register-answer" className="form-input" type="text" name="securityAnswer" placeholder="Choose an answer you’ll remember" value={formData.securityAnswer} onChange={handleChange} required />
                </div>

                <button type="submit" className="btn-primary auth-submit register-wide">Create account <ArrowRight size={17}/></button>
            </form>

            <div className="auth-footer">
                <p>We’ll use these details to keep your travel workspace together.</p>
            </div>
                </div>
                <div className="auth-legal">Your details are used to manage your OptiRoute account.</div>
            </section>
        </div>
    );
};

export default Register;
