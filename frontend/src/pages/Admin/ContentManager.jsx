import { useState, useEffect } from 'react';
import axios from 'axios';

const ContentManager = () => {
  const [contents, setContents] = useState([]);
  const [sectionKey, setSectionKey] = useState('');
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchContent();
  }, []);

  const fetchContent = async () => {
    try {
      const res = await axios.get('http://localhost:8000/api/page-contents');
      setContents(res.data);
    } catch (e) {
      console.error(e);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await axios.put(`http://localhost:8000/api/page-contents/${editingId}`, { title, body });
      } else {
        await axios.post('http://localhost:8000/api/page-contents', { section_key: sectionKey, title, body });
      }
      setSectionKey('');
      setTitle('');
      setBody('');
      setEditingId(null);
      fetchContent();
    } catch (e) {
      console.error(e);
    }
  };

  const handleEdit = (content) => {
    setSectionKey(content.section_key);
    setTitle(content.title || '');
    setBody(content.body || '');
    setEditingId(content.id);
  };

  const handleDelete = async (id) => {
    if (confirm('Are you sure you want to delete this content section?')) {
      try {
        await axios.delete(`http://localhost:8000/api/page-contents/${id}`);
        fetchContent();
      } catch (e) {
        console.error(e);
      }
    }
  };

  return (
    <div className="bg-black p-6 rounded border border-gray-800">
      <h2 className="text-2xl font-bold text-white mb-6 uppercase tracking-widest">Manage Page Content</h2>
      
      <form onSubmit={handleSubmit} className="mb-8 bg-gray-900 p-4 rounded border border-gray-800 space-y-4">
        <div>
          <label className="block text-gray-400 text-sm mb-1">Section Key (e.g. 'home_hero', 'about_text')</label>
          <input type="text" value={sectionKey} onChange={(e) => setSectionKey(e.target.value)} disabled={!!editingId} required className="w-full bg-black border border-gray-700 rounded px-3 py-2 text-white focus:outline-none focus:border-yellow-500 disabled:opacity-50" />
        </div>
        <div>
          <label className="block text-gray-400 text-sm mb-1">Title</label>
          <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} className="w-full bg-black border border-gray-700 rounded px-3 py-2 text-white focus:outline-none focus:border-yellow-500" />
        </div>
        <div>
          <label className="block text-gray-400 text-sm mb-1">Body Text</label>
          <textarea value={body} onChange={(e) => setBody(e.target.value)} rows="4" className="w-full bg-black border border-gray-700 rounded px-3 py-2 text-white focus:outline-none focus:border-yellow-500" />
        </div>
        <button type="submit" className="bg-yellow-600 hover:bg-yellow-500 text-white font-bold py-2 px-4 rounded transition-colors uppercase text-sm">
          {editingId ? 'Update Content' : 'Add Content'}
        </button>
        {editingId && (
          <button type="button" onClick={() => { setEditingId(null); setSectionKey(''); setTitle(''); setBody(''); }} className="ml-2 text-gray-400 hover:text-white text-sm">Cancel</button>
        )}
      </form>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-gray-800">
              <th className="py-2 px-4 text-gray-400 font-medium uppercase text-sm">Section Key</th>
              <th className="py-2 px-4 text-gray-400 font-medium uppercase text-sm">Title</th>
              <th className="py-2 px-4 text-gray-400 font-medium uppercase text-sm">Actions</th>
            </tr>
          </thead>
          <tbody>
            {contents.map(c => (
              <tr key={c.id} className="border-b border-gray-800/50 hover:bg-gray-900/50">
                <td className="py-3 px-4 text-yellow-500 font-mono text-sm">{c.section_key}</td>
                <td className="py-3 px-4 text-white">{c.title}</td>
                <td className="py-3 px-4">
                  <button onClick={() => handleEdit(c)} className="text-yellow-500 hover:text-yellow-400 mr-3 text-sm">Edit</button>
                  <button onClick={() => handleDelete(c.id)} className="text-red-500 hover:text-red-400 text-sm">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ContentManager;
