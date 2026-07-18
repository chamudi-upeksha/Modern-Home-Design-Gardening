import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import CategoryManager from './CategoryManager';
import ImageManager from './ImageManager';
import ContentManager from './ContentManager';

const Dashboard = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState({ images: 0, categories: 0 });
  const [activeTab, setActiveTab] = useState('dashboard');

  useEffect(() => {
    const token = localStorage.getItem('admin_token');
    if (!token) {
      navigate('/admin/login');
      return;
    }

    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;

    const fetchStats = async () => {
      try {
        const catRes = await axios.get('http://localhost:8000/api/categories');
        const imgRes = await axios.get('http://localhost:8000/api/images');
        setStats({
          categories: catRes.data.length,
          images: imgRes.data.length
        });
      } catch (err) {
        if (err.response?.status === 401) {
          localStorage.removeItem('admin_token');
          navigate('/admin/login');
        }
      }
    };

    fetchStats();
  }, [navigate]);

  const handleLogout = async () => {
    try {
      await axios.post('http://localhost:8000/api/logout');
    } catch(e) {}
    localStorage.removeItem('admin_token');
    navigate('/admin/login');
  };

  return (
    <div className="min-h-screen bg-[#1b1b1b] text-gray-300 flex">
      {/* Sidebar */}
      <div className="w-64 bg-black border-r border-gray-800 p-6 flex flex-col">
        <h2 className="text-xl font-bold text-white mb-8 uppercase tracking-widest text-center">Admin Panel</h2>
        <nav className="flex-1 space-y-4">
          <button onClick={() => setActiveTab('dashboard')} className={`w-full text-left px-4 py-2 rounded transition-colors ${activeTab === 'dashboard' ? 'bg-yellow-600 text-white font-bold' : 'hover:bg-gray-800'}`}>Dashboard Overview</button>
          <button onClick={() => setActiveTab('categories')} className={`w-full text-left px-4 py-2 rounded transition-colors ${activeTab === 'categories' ? 'bg-yellow-600 text-white font-bold' : 'hover:bg-gray-800'}`}>Manage Categories</button>
          <button onClick={() => setActiveTab('images')} className={`w-full text-left px-4 py-2 rounded transition-colors ${activeTab === 'images' ? 'bg-yellow-600 text-white font-bold' : 'hover:bg-gray-800'}`}>Manage Images</button>
          <button onClick={() => setActiveTab('content')} className={`w-full text-left px-4 py-2 rounded transition-colors ${activeTab === 'content' ? 'bg-yellow-600 text-white font-bold' : 'hover:bg-gray-800'}`}>Manage Content</button>
        </nav>
        <button onClick={handleLogout} className="mt-auto px-4 py-2 border border-gray-700 hover:bg-gray-800 rounded text-center transition-colors">
          Logout
        </button>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-10 overflow-y-auto h-screen">
        {activeTab === 'dashboard' && (
          <>
            <h1 className="text-3xl font-bold text-white mb-8">Dashboard Overview</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-black p-6 rounded-lg border border-gray-800 shadow-xl flex items-center justify-between">
                <div>
                  <h3 className="text-gray-400 text-sm font-bold uppercase tracking-widest mb-1">Total Images</h3>
                  <p className="text-4xl font-bold text-white">{stats.images}</p>
                </div>
                <div className="text-yellow-500">
                  <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                </div>
              </div>
              <div className="bg-black p-6 rounded-lg border border-gray-800 shadow-xl flex items-center justify-between">
                <div>
                  <h3 className="text-gray-400 text-sm font-bold uppercase tracking-widest mb-1">Total Categories</h3>
                  <p className="text-4xl font-bold text-white">{stats.categories}</p>
                </div>
                <div className="text-yellow-500">
                  <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
                </div>
              </div>
            </div>
          </>
        )}
        
        {activeTab === 'categories' && <CategoryManager />}
        {activeTab === 'images' && <ImageManager />}
        {activeTab === 'content' && <ContentManager />}
      </div>
    </div>
  );
};

export default Dashboard;
