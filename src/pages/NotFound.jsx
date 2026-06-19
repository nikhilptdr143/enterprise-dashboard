import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <div className="login-page">
      <div className="login-box">
        <h1>Page Not Found</h1>
        <Link to="/dashboard">Go to Dashboard</Link>
      </div>
    </div>
  );
}

export default NotFound;