import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      // First hit the Sanctum CSRF endpoint (standard Laravel procedure)
      await axios.get('http://localhost:8000/sanctum/csrf-cookie', { withCredentials: true });
      
      const response = await axios.post('http://localhost:8000/api/login', { email, password }, {
        headers: { 'Accept': 'application/json' },
        withCredentials: true
      });
      
      if (response.data.token) {
        localStorage.setItem('admin_token', response.data.token);
        navigate('/admin/dashboard');
      }
    } catch (err) {
      setError('Invalid credentials or server error.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#1b1b1b]">
      <div className="bg-black p-8 rounded-lg shadow-xl max-w-md w-full border border-gray-800">
        <h2 className="text-3xl font-bold text-center text-white mb-6 uppercase tracking-widest">Admin Login</h2>
        
        {error && <div className="bg-red-500/20 border border-red-500 text-red-500 px-4 py-2 rounded mb-4 text-center">{error}</div>}
        
        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-gray-400 text-sm mb-2">Email Address</label>
            <input 
              type="email" 
              className="w-full bg-gray-900 border border-gray-700 rounded px-4 py-3 text-white focus:outline-none focus:border-yellow-500 transition-colors"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div>
            <label className="block text-gray-400 text-sm mb-2">Password</label>
            <input 
              type="password" 
              className="w-full bg-gray-900 border border-gray-700 rounded px-4 py-3 text-white focus:outline-none focus:border-yellow-500 transition-colors"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button 
            type="submit" 
            className="w-full bg-yellow-600 hover:bg-yellow-500 text-white font-bold py-3 px-4 rounded transition-colors uppercase tracking-wider"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
