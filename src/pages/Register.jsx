
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api/axios.js';
import { setCredentials } from '../slices/authSlice.js';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();

  async function onSubmit(e) {
    e.preventDefault();
    setError('');
    try {
      const { data } = await api.post('/auth/register', { name, email, password });
      dispatch(setCredentials({ token: data.token, user: data.user }));
      navigate('/dashboard', { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    }
  }

  return (
    <div className="flex items-center justify-center min-h-screen">
      <form onSubmit={onSubmit} className="w-full max-w-sm bg-white p-6 rounded shadow">
        <h1 className="text-2xl font-semibold mb-4">Create account</h1>
        {error && <p className="text-red-600 text-sm mb-2">{error}</p>}
        <label className="block mb-2 text-sm">Name</label>
        <input value={name} onChange={(e) => setName(e.target.value)} className="input input-bordered w-full mb-3 border rounded px-3 py-2" />
        <label className="block mb-2 text-sm">Email</label>
        <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" className="input input-bordered w-full mb-3 border rounded px-3 py-2" />
        <label className="block mb-2 text-sm">Password</label>
        <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" className="input input-bordered w-full mb-4 border rounded px-3 py-2" />
        <button className="w-full bg-blue-600 text-white py-2 rounded">Sign up</button>
        <p className="text-sm mt-3">Have an account? <Link className="text-blue-600" to="/login">Login</Link></p>
      </form>
    </div>
  );
}


