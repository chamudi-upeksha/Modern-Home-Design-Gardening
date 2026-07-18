import { useState, useEffect } from 'react';
import axios from 'axios';

const CategoryManager = () => {
  const [categories, setCategories] = useState([]);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const res = await axios.get('http://localhost:8000/api/categories');
      setCategories(res.data);
    } catch (e) {
      console.error(e);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await axios.put(`http://localhost:8000/api/categories/${editingId}`, { name, description });
      } else {
        await axios.post('http://localhost:8000/api/categories', { name, description });
      }
      setName('');
      setDescription('');
      setEditingId(null);
      fetchCategories();
    } catch (e) {
      console.error(e);
    }
  };

  const handleEdit = (cat) => {
    setName(cat.name);
    setDescription(cat.description || '');
    setEditingId(cat.id);
  };

  const handleDelete = async (id) => {
    if (confirm('Are you sure you want to delete this category?')) {
      try {
        await axios.delete(`http://localhost:8000/api/categories/${id}`);
        fetchCategories();
      } catch (e) {
        console.error(e);
      }
    }
  };

  return (
    <div className="bg-black p-6 rounded border border-gray-800">
      <h2 className="text-2xl font-bold text-white mb-6 uppercase tracking-widest">Manage Categories</h2>
      
      <form onSubmit={handleSubmit} className="mb-8 bg-gray-900 p-4 rounded border border-gray-800 space-y-4">
        <div>
          <label className="block text-gray-400 text-sm mb-1">Category Name</label>
          <input 
            type="text" 
            value={name} 
            onChange={(e) => setName(e.target.value)} 
            required 
            className="w-full bg-black border border-gray-700 rounded px-3 py-2 text-white focus:outline-none focus:border-yellow-500"
          />
        </div>
        <div>
          <label className="block text-gray-400 text-sm mb-1">Description (optional)</label>
          <textarea 
            value={description} 
            onChange={(e) => setDescription(e.target.value)} 
            className="w-full bg-black border border-gray-700 rounded px-3 py-2 text-white focus:outline-none focus:border-yellow-500"
          />
        </div>
        <button type="submit" className="bg-yellow-600 hover:bg-yellow-500 text-white font-bold py-2 px-4 rounded transition-colors uppercase text-sm">
          {editingId ? 'Update Category' : 'Add Category'}
        </button>
        {editingId && (
          <button type="button" onClick={() => { setEditingId(null); setName(''); setDescription(''); }} className="ml-2 text-gray-400 hover:text-white text-sm">
            Cancel
          </button>
        )}
      </form>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-gray-800">
              <th className="py-2 px-4 text-gray-400 font-medium uppercase text-sm">Name</th>
              <th className="py-2 px-4 text-gray-400 font-medium uppercase text-sm">Description</th>
              <th className="py-2 px-4 text-gray-400 font-medium uppercase text-sm">Actions</th>
            </tr>
          </thead>
          <tbody>
            {categories.map(cat => (
              <tr key={cat.id} className="border-b border-gray-800/50 hover:bg-gray-900/50">
                <td className="py-3 px-4 text-white">{cat.name}</td>
                <td className="py-3 px-4 text-gray-400">{cat.description}</td>
                <td className="py-3 px-4">
                  <button onClick={() => handleEdit(cat)} className="text-yellow-500 hover:text-yellow-400 mr-3 text-sm">Edit</button>
                  <button onClick={() => handleDelete(cat.id)} className="text-red-500 hover:text-red-400 text-sm">Delete</button>
                </td>
              </tr>
            ))}
            {categories.length === 0 && (
              <tr>
                <td colSpan="3" className="py-4 text-center text-gray-500">No categories found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CategoryManager;
