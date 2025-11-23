import { useState } from 'react';
import { login, signup } from '../api';

const Login = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isSignup, setIsSignup] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isSignup) {
        await signup(username, password);
        alert('Signup successful! Please login.');
        setIsSignup(false);
      } else {
        const res = await login(username, password);
        onLogin(res.data.token, username);
      }
    } catch (err) {
      if (!isSignup) {
        window.alert('Invalid username/password');
      } else {
        alert('Signup failed: ' + (err.response?.data?.error || err.message));
      }
    }
  };

  return (
    <div className="card">
      <h2>{isSignup ? 'Signup' : 'Login'}</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit">{isSignup ? 'Sign Up' : 'Login'}</button>
        <button type="button" onClick={() => setIsSignup(!isSignup)} style={{background: 'grey'}}>
          Switch to {isSignup ? 'Login' : 'Signup'}
        </button>
      </form>
    </div>
  );
};

export default Login;

