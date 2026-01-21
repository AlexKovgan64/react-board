import './styles.css'

const AuthModule = () => {
    return (
        <>
            <div className="app">
                <nav className="navbar">
                    <a href="index.html" className="navbar-brand">
                        <i className="fas fa-chalkboard"></i>
                        Interactive Boards
                    </a>
                    <ul className="navbar-nav">
                        <li><a href="#" className="nav-link">Home</a></li>
                        <li><a href="#" className="nav-link btn btn-outline">Sign Up</a></li>
                    </ul>
                </nav>

                <main className="main-content">
                    <div className="container">
                        <div className="auth-page">
                            <div className="auth-container">
                                <div className="auth-card">
                                    <div className="auth-header">
                                        <h1>Welcome Back</h1>
                                        <p className="auth-subtitle">Sign in to your account</p>
                                    </div>

                                    <div className="alert alert-danger" id="errorAlert" >
                                        <i className="fas fa-exclamation-circle"></i>
                                        <span id="errorMessage"></span>
                                    </div>

                                    <form id="loginForm" className="auth-form">
                                        <div className="form-group">
                                            <label htmlFor="email" className="form-label">Email Address</label>
                                            <input
                                                type="email"
                                                id="email"
                                                name="email"
                                                className="form-control"
                                                placeholder="Enter your email"
                                                required
                                            />
                                            <div className="error-message" id="emailError">
                                                <i className="fas fa-exclamation-triangle"></i>
                                                <span>Please enter a valid email address</span>
                                            </div>
                                        </div>

                                        <div className="form-group">
                                            <label htmlFor="password" className="form-label">Password</label>
                                            <input
                                                type="password"
                                                id="password"
                                                name="password"
                                                className="form-control"
                                                placeholder="Enter your password"
                                                required
                                            />
                                            <div className="error-message" id="passwordError" >
                                                <i className="fas fa-exclamation-triangle"></i>
                                                <span>Password must be at least 8 characters</span>
                                            </div>
                                        </div>

                                        <div className="form-group">
                                            <label className="form-check">
                                                <input type="checkbox" id="rememberMe" />
                                                <span>Remember me</span>
                                            </label>
                                        </div>

                                        <button type="submit" className="btn btn-primary w-100" id="submitBtn">
                                            <span id="buttonText">Sign In</span>
                                            <div className="spinner" id="loadingSpinner" ></div>
                                        </button>
                                    </form>

                                    <div className="auth-footer">
                                        <p className="text-center">
                                            Don't have an account?
                                            <a href="#" className="auth-link">Sign up here</a>
                                        </p>
                                        <p className="text-center">
                                            <a href="#" className="auth-link">Forgot your password?</a>
                                        </p>
                                    </div>

                                    <div className="auth-divider">
                                        <span>Or continue with</span>
                                    </div>

                                    <div className="social-login">
                                        <button className="btn btn-outline w-100">
                                            <i className="fab fa-google"></i>
                                            Continue with Google
                                        </button>
                                    </div>
                                </div>

                                <div className="auth-info">
                                    <div className="info-card">
                                        <h3><i className="fas fa-bolt"></i> Real-Time Features</h3>
                                        <ul>
                                            <li><i className="fas fa-check"></i> Live collaboration with team members</li>
                                            <li><i className="fas fa-check"></i> See cursor positions in real-time</li>
                                            <li><i className="fas fa-check"></i> Instant object synchronization</li>
                                            <li><i className="fas fa-check"></i> Focus management for objects</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </main>
            </div>

        </>
    )
}

export default AuthModule;