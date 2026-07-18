import { useState, useEffect, useRef } from 'react';
import axios from 'axios';

const ImageManager = () => {
  const [images, setImages] = useState([]);
  const [categories, setCategories] = useState([]);
  
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [isFeatured, setIsFeatured] = useState(false);
  const [file, setFile] = useState(null);
  
  const fileInputRef = useRef(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [imgRes, catRes] = await Promise.all([
        axios.get('http://localhost:8000/api/images'),
        axios.get('http://localhost:8000/api/categories')
      ]);
      setImages(imgRes.data);
      setCategories(catRes.data);
    } catch (e) {
      console.error(e);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) return alert('Please select an image file');
    
    const formData = new FormData();
    formData.append('title', title);
    if (description) formData.append('description', description);
    formData.append('category_id', categoryId);
    formData.append('is_featured', isFeatured ? '1' : '0');
    formData.append('image', file);

    try {
      await axios.post('http://localhost:8000/api/images', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setTitle('');
      setDescription('');
      setCategoryId('');
      setIsFeatured(false);
      setFile(null);
      if (fileInputRef.current) fileInputRef.current.value = '';
      fetchData();
    } catch (e) {
      console.error(e);
    }
  };

  const handleDelete = async (id) => {
    if (confirm('Are you sure you want to delete this image?')) {
      try {
        await axios.delete(`http://localhost:8000/api/images/${id}`);
        fetchData();
      } catch (e) {
        console.error(e);
      }
    }
  };

  return (
    <div className="bg-black p-6 rounded border border-gray-800">
      <h2 className="text-2xl font-bold text-white mb-6 uppercase tracking-widest">Manage Images</h2>
      
      <form onSubmit={handleSubmit} className="mb-8 bg-gray-900 p-4 rounded border border-gray-800 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-gray-400 text-sm mb-1">Title</label>
          <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} required className="w-full bg-black border border-gray-700 rounded px-3 py-2 text-white focus:outline-none focus:border-yellow-500" />
        </div>
        <div>
          <label className="block text-gray-400 text-sm mb-1">Category</label>
          <select value={categoryId} onChange={(e) => setCategoryId(e.target.value)} required className="w-full bg-black border border-gray-700 rounded px-3 py-2 text-white focus:outline-none focus:border-yellow-500">
            <option value="">Select a category</option>
            {categories.map(cat => <option key={cat.id} value={cat.id}>{cat.name}</option>)}
          </select>
        </div>
        <div className="md:col-span-2">
          <label className="block text-gray-400 text-sm mb-1">Description</label>
          <input type="text" value={description} onChange={(e) => setDescription(e.target.value)} className="w-full bg-black border border-gray-700 rounded px-3 py-2 text-white focus:outline-none focus:border-yellow-500" />
        </div>
        <div>
          <label className="block text-gray-400 text-sm mb-1">Upload Image</label>
          <input type="file" accept="image/*" onChange={(e) => setFile(e.target.files[0])} ref={fileInputRef} required className="w-full text-gray-400" />
        </div>
        <div className="flex items-end">
          <label className="flex items-center space-x-2 text-gray-400 cursor-pointer">
            <input type="checkbox" checked={isFeatured} onChange={(e) => setIsFeatured(e.target.checked)} className="form-checkbox h-5 w-5 text-yellow-500" />
            <span>Mark as Featured (Hero Slider)</span>
          </label>
        </div>
        <div className="md:col-span-2 mt-4">
          <button type="submit" className="bg-yellow-600 hover:bg-yellow-500 text-white font-bold py-2 px-4 rounded transition-colors uppercase text-sm">
            Upload Image
          </button>
        </div>
      </form>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {images.map(img => (
          <div key={img.id} className="border border-gray-800 rounded bg-gray-900 overflow-hidden relative group">
            <img src={img.thumbnail_url || img.image_url} alt={img.title} className="w-full h-48 object-cover" />
            {img.is_featured && <span className="absolute top-2 left-2 bg-yellow-500 text-black text-xs font-bold px-2 py-1 rounded">FEATURED</span>}
            <div className="p-3">
              <h3 className="text-white font-bold truncate">{img.title}</h3>
              <p className="text-gray-400 text-xs mb-2 truncate">{img.category?.name}</p>
              <button onClick={() => handleDelete(img.id)} className="text-red-500 hover:text-red-400 text-xs uppercase tracking-wider font-bold">Delete</button>
            </div>
          </div>
        ))}
        {images.length === 0 && <div className="col-span-full py-8 text-center text-gray-500">No images uploaded yet.</div>}
      </div>
    </div>
  );
};

export default ImageManager;
