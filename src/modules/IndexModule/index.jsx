import React from 'react';

const IndexModule = () => {
  return (
    <>
      {/* Основной контейнер */}
      <div className="app">

        {/* Навигационная панель */}
        <nav className="navbar navbar-expand-lg navbar-light bg-light">
          <div className="container">
            <a href="#" className="navbar-brand">
              <i className="fas fa-chalkboard"></i> Interactive Boards
            </a>
            <button
              className="navbar-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarNav"
              aria-controls="navbarNav"
              aria-expanded="false"
              aria-label="Toggle navigation"
            >
              <span className="navbar-toggler-icon"></span>
            </button>
            <div className="collapse navbar-collapse" id="navbarNav">
              <ul className="navbar-nav ms-auto">
                <li className="nav-item">
                  <a href="#" className="nav-link">
                    Sign In
                  </a>
                </li>
                <li className="nav-item">
                  <a href="#" className="nav-link  btn-primary ms-2">
                    Sign Up
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </nav>

        {/* Hero section */}
        <section className="py-5 bg-light">
          <div className="container">
            <div className="hero-content text-center mb-5">
              <h1 className="mb-4">Collaborate in Real-Time on Interactive Boards</h1>
              <p className="lead mb-4">
                Create, share, and collaborate on interactive boards with your team in real-time.
                Perfect for brainstorming, planning, and creative sessions.
              </p>
              <div className="d-flex justify-content-center gap-3 flex-wrap">
                <a href="#" className="btn btn-primary btn-lg">
                  <i className="fas fa-rocket me-2"></i>Get Started Free
                </a>
                <a href="#" className="btn btn-outline-primary btn-lg">
                  <i className="fas fa-eye me-2"></i>Browse Public Boards
                </a>
              </div>
            </div>

            {/* Features */}
            <div className="row g-4">
              {[
                { icon: 'users', title: 'Real-Time Collaboration', desc: 'Work together with your team in real-time. See cursor positions and edits instantly.' },
                { icon: 'shapes', title: 'Rich Drawing Tools', desc: 'Draw shapes, add text, insert images, and create lines with advanced editing capabilities.' },
                { icon: 'share-alt', title: 'Easy Sharing', desc: 'Share boards via email or generate public links. Control access and permissions.' },
                { icon: 'heart', title: 'Community Boards', desc: 'Discover and like public boards created by other users in the community.' }
              ].map((feature, idx) => (
                <div key={idx} className="col-md-6 col-lg-3">
                  <div className="card h-100 border-0 shadow-sm">
                    <div className="card-body text-center">
                      <div className="mb-3 text-secondary">
                        <i className={`fas fa-${feature.icon} fa-3x`}></i>
                      </div>
                      <h5>{feature.title}</h5>
                      <p className="small">{feature.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Demo Section */}
        <section className="py-5">
          <div className="container">
            <h2 className="text-center mb-4">Interactive Canvas Demo</h2>
            <p className="text-center text-muted mb-5">
              Experience the power of real-time collaboration with our interactive canvas
            </p>
            <div className="d-flex flex-column flex-lg-row gap-4 align-items-center">
              {/* Canvas area */}
              <div className="border rounded bg-white d-flex align-items-center justify-content-center" style={{ height: '500px', width: '100%', maxWidth: '1600px' }}>
                <div className="text-center p-4">
                  <i className="fas fa-chalkboard-teacher fa-3x text-secondary mb-3"></i>
                  <p>Interactive Canvas Area (1600x900)</p>
                  {/* Инструменты */}
                  <div className="d-flex flex-wrap justify-content-center gap-3 mt-3">
                    {[
                      { icon: 'mouse-pointer', label: 'Select' },
                      { icon: 'square', label: 'Rectangle' },
                      { icon: 'circle', label: 'Circle' },
                      { icon: 'font', label: 'Text' },
                      { icon: 'image', label: 'Image' },
                      { icon: 'slash', label: 'Line' }
                    ].map((tool, idx) => (
                      <div
                        key={idx}
                        className={`btn btn-outline-secondary d-flex flex-column align-items-center py-2 px-3 rounded ${idx === 0 ? 'border-primary text-primary' : ''}`}
                        style={{ width: '80px' }}
                      >
                        <i className={`fas fa-${tool.icon} mb-1`}></i>
                        <small>{tool.label}</small>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              {/* Key features */}
              <div className="bg-white p-4 rounded shadow-sm" style={{ maxWidth: '400px', flex: '1' }}>
                <h3 className="mb-4">Key Features</h3>
                <ul className="list-unstyled">
                  {[
                    'Real-time WebSocket synchronization',
                    'Object locking and focus management',
                    'Multiple user collaboration',
                    'Preserve image aspect ratios',
                    'Rotate and resize objects',
                    'Boundary-aware canvas'
                  ].map((feature, idx) => (
                    <li key={idx} className="mb-2 d-flex align-items-center">
                      <i className="fas fa-check-circle text-success me-2"></i>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-5 bg-primary text-white text-center">
          <div className="container">
            <h2 className="mb-3">Ready to start collaborating?</h2>
            <p className="mb-4">
              Join thousands of teams using Interactive Boards for their creative workflows.
            </p>
            <a href="#" className="btn btn-light btn-lg">
              <i className="fas fa-user-plus me-2"></i>Create Free Account
            </a>
          </div>
        </section>

        {/* Footer */}
        <footer className="footer bg-dark text-white pt-5 pb-3 mt-5">
          <div className="container">
            <div className="row">
              <div className="col-md-4 mb-4">
                <h3>
                  <i className="fas fa-chalkboard me-2"></i> Interactive Boards
                </h3>
                <p className="text-muted">Real-time collaborative whiteboard platform</p>
              </div>
              <div className="col-md-2 mb-4">
                <h4>Product</h4>
                <ul className="list-unstyled">
                  <li>
                    <a href="#" className="text-white text-decoration-none">
                      Public Boards
                    </a>
                  </li>
                  <li>
                    <a href="#" className="text-white text-decoration-none">
                      Sign In
                    </a>
                  </li>
                  <li>
                    <a href="#" className="text-black text-decoration-none">
                      Sign Up
                    </a>
                  </li>
                </ul>
              </div>
              <div className="col-md-3 mb-4">
                <h4>Resources</h4>
                <ul className="list-unstyled">
                  <li>
                    <a href="#" className="text-white text-decoration-none">
                      Documentation
                    </a>
                  </li>
                  <li>
                    <a href="#" className="text-white text-decoration-none">
                      API Reference
                    </a>
                  </li>
                  <li>
                    <a href="#" className="text-white text-decoration-none">
                      Help Center
                    </a>
                  </li>
                </ul>
              </div>
              <div className="col-md-3 mb-4">
                <h4>Legal</h4>
                <ul className="list-unstyled">
                  <li>
                    <a href="#" className="text-white text-decoration-none">
                      Privacy Policy
                    </a>
                  </li>
                  <li>
                    <a href="#" className="text-white text-decoration-none">
                      Terms of Service
                    </a>
                  </li>
                  <li>
                    <a href="#" className="text-white text-decoration-none">
                      Cookie Policy
                    </a>
                  </li>
                </ul>
              </div>
            </div>
            <hr className="my-4 bg-secondary" />
            <div className="text-center text-muted">
              <p>&copy; 2024 Interactive Boards. All rights reserved.</p>
            </div>
          </div>
        </footer>

        {/* Login Modal */}
        <div
          id="loginModal"
          className="modal fade"
          tabIndex="-1"
          aria-hidden="true"
        >
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Sign In</h5>
                <button
                  type="button"
                  className="btn-close"
                  data-bs-dismiss="modal"
                  aria-label="Close"
                ></button>
              </div>
              <div className="modal-body">
                <div className="alert alert-danger d-none" id="loginError">
                  Invalid email or password
                </div>
                <form id="loginForm">
                  <div className="mb-3">
                    <label htmlFor="modalEmail" className="form-label">
                      Email
                    </label>
                    <input
                      type="email"
                      id="modalEmail"
                      className="form-control"
                      placeholder="Enter your email"
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label htmlFor="modalPassword" className="form-label">
                      Password
                    </label>
                    <input
                      type="password"
                      id="modalPassword"
                      className="form-control"
                      placeholder="Enter your password"
                      required
                    />
                  </div>
                </form>
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  data-bs-dismiss="modal"
                >
                  Cancel
                </button>
                <button type="button" className="btn btn-primary">
                  Sign In
                </button>
              </div>
            </div>
          </div>
        </div>

      </div>
    </>
  );
};

export default IndexModule;