import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom';
import {register} from '../api/auth'

const RegisterPage = () => {

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)

  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      

      const res  = await register(email,password);

      const data = await res.json();
      if (!res.ok) {
        setError(data.error);
        return;
      }

      navigate('/login');
    } catch (err) {
      setError('Something went wrong. Try again.')
    } finally {
      setLoading(false);
    }
  }
  return (
    <div className="auth-container">
    <div className="auth-card">
      <h1>Register</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <input
            type="email"
            placeholder='email'
            value={email}
            onChange={e => setEmail(e.target.value)}
          />

        </div>

        <div>
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={e => setPassword(e.target.value)}
          />
        </div>
        {error && <p className="error">{error}</p>}
        <button className="btn-primary" type='submit' disabled={loading}>
          {loading ?'Registering...' : 'Register'}
        </button>

      </form>
      <p className="auth-link" >Already have an account? <Link to="/login">Login</Link></p>

    </div>
    </div>

  )
}

export default RegisterPage