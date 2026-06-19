import { Navigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';

function Login() {
  const { login, isLoggedIn } = useAppContext();

  if (isLoggedIn) {
    return <Navigate to="/dashboard" />;
  }

  return (
    <div className="login-page">
      <div className="login-box">
        <h1>Dashboard Login</h1>
        <p>Click button to login as demo admin.</p>
        <button onClick={login}>Login as Admin</button>
      </div>
    </div>
  );
}

export default Login;