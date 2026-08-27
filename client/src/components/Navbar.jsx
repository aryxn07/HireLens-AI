
export default function Navbar({ onResumeClick }) {
  function handleResumeClick(e) {
    e.preventDefault();
    onResumeClick();
  }
  return (
    <nav className="ra-navbar navbar navbar-expand-lg px-4 py-3">
      <div className="container-fluid">
        <span className="ra-logo">HireLens-AI</span>

        <div className="d-none d-lg-flex ms-5 gap-4">
          <a href="#" className="text-dark text-decoration-none" onClick={handleResumeClick}>Resume</a>
          <a href="#" className="text-dark text-decoration-none">Reports</a>
          <a href="#" className="text-dark text-decoration-none">Pricing</a>
        </div>

        <div className="ms-auto d-flex gap-2">
          <button className="btn btn-outline-secondary sign-in">Sign In</button>
          <button className="btn ra-btn-green">Get Started</button>
        </div>
      </div>
    </nav>
  );
}
