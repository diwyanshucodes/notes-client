import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import {login} from '../api/auth'
const LoginPage = () => {

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
     const res = await login(email,password);

      const data = await res.json();
      if (!res.ok) {
        setError(data.error);
        return;
      }

      localStorage.setItem('token', data.token);
      navigate('/notes');
    } catch (err) {
      setError('Something went wrong. Try again')
    } finally {
      setLoading(false);
    }
  }
  return (
    <div className="auth-container">

    <div className="auth-card">
      <h1>Login</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <input
            type="email"
            placeholder='Email'
            value={email}
            onChange={e => setEmail(e.target.value)}
          />
        </div>

        <div>
          <input type="password"
            placeholder='password'
            value={password}
            onChange={e => setPassword(e.target.value)}
          />

          {error && <p className="error">{error}</p>}

          <button className="btn-primary" type='submit' disabled={loading}>
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </div>
      </form>
      <p className="auth-link">No Account? <Link to='/register'>Register</Link></p>

    </div>
    </div>
  )
}

export default LoginPage