import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api/axiosConfig';
import { useAuth } from '../context/AuthContext';
import { Upload, Plus, X, Loader2, ArrowLeft } from 'lucide-react';

const AddResource = () => {
    const navigate = useNavigate();
    const { isAuthenticated } = useAuth();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const [formData, setFormData] = useState({
        title: '',
        description: '',
        category: 'Other',
        condition: 'Good',
        location: '',
        tags: []
    });

    const [currentTag, setCurrentTag] = useState('');

    const categories = ['Tools', 'Books', 'Electronics', 'Sports', 'Home', 'Party', 'Camping', 'Other'];
    const conditions = ['New', 'Like New', 'Good', 'Fair', 'Poor'];

    // In a real app, you would handle actual file uploads to S3/Cloudinary and store URLs
    // For MVP, we'll store basic dummy image URLs or omit images for now

    // Redirect logic if manual navigation occurs
    if (!isAuthenticated) {
        navigate('/login');
        return null; // Avoid rendering
    }

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleAddTag = (e) => {
        e.preventDefault();
        if (currentTag.trim() && !formData.tags.includes(currentTag.trim())) {
            setFormData({ ...formData, tags: [...formData.tags, currentTag.trim()] });
            setCurrentTag('');
        }
    };

    const removeTag = (tagToRemove) => {
        setFormData({ ...formData, tags: formData.tags.filter(t => t !== tagToRemove) });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const payload = {
                ...formData,
                images: [] // Placeholder for MVP
            };
            const response = await api.post('/resources', payload);
            navigate(`/resources/${response.data.id}`);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to list resource. Verify the server is running.');
            setLoading(false);
        }
    };

    return (
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <Link to="/dashboard" className="inline-flex items-center gap-2 text-gray-500 hover:text-blue-600 mb-6 font-medium transition-colors">
                <ArrowLeft size={18} /> Back to Dashboard
            </Link>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="bg-gradient-to-r from-blue-600 to-indigo-700 p-8 text-white">
                    <h1 className="text-3xl font-extrabold mb-2">List an Item</h1>
                    <p className="text-blue-100">Share your gear with the community and help others save money.</p>
                </div>

                <div className="p-8">
                    {error && (
                        <div className="mb-6 bg-red-50 text-red-700 p-4 rounded-lg border border-red-200">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="md:col-span-2">
                                <label className="block text-sm font-medium text-gray-700 mb-2">Item Title</label>
                                <input
                                    type="text" required name="title"
                                    value={formData.title} onChange={handleChange}
                                    className="w-full px-4 py-3 rounded-lg border-gray-300 shadow-sm focus:ring-blue-500 focus:border-blue-500"
                                    placeholder="e.g. Bosch Power Drill"
                                />
                            </div>

                            <div className="md:col-span-2">
                                <label className="block text-sm font-medium text-gray-700 mb-2">Product Description</label>
                                <textarea
                                    required name="description" rows="4"
                                    value={formData.description} onChange={handleChange}
                                    className="w-full px-4 py-3 rounded-lg border-gray-300 shadow-sm focus:ring-blue-500 focus:border-blue-500"
                                    placeholder="Provide details about the item's features, included accessories, and any usage instructions."
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                                <select
                                    name="category" value={formData.category} onChange={handleChange}
                                    className="w-full px-4 py-3 rounded-lg border-gray-300 shadow-sm focus:ring-blue-500 focus:border-blue-500"
                                >
                                    {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Condition</label>
                                <select
                                    name="condition" value={formData.condition} onChange={handleChange}
                                    className="w-full px-4 py-3 rounded-lg border-gray-300 shadow-sm focus:ring-blue-500 focus:border-blue-500"
                                >
                                    {conditions.map(cond => <option key={cond} value={cond}>{cond}</option>)}
                                </select>
                            </div>

                            <div className="md:col-span-2">
                                <label className="block text-sm font-medium text-gray-700 mb-2">Pickup Location</label>
                                <input
                                    type="text" required name="location"
                                    value={formData.location} onChange={handleChange}
                                    className="w-full px-4 py-3 rounded-lg border-gray-300 shadow-sm focus:ring-blue-500 focus:border-blue-500"
                                    placeholder="e.g. Downtown Seattle, zip code 98101"
                                />
                            </div>

                            <div className="md:col-span-2">
                                <label className="block text-sm font-medium text-gray-700 mb-2">Tags (Keywords for search)</label>
                                <div className="flex gap-2 mb-3">
                                    <input
                                        type="text"
                                        value={currentTag}
                                        onChange={(e) => setCurrentTag(e.target.value)}
                                        onKeyDown={(e) => e.key === 'Enter' && handleAddTag(e)}
                                        className="w-full px-4 py-3 rounded-lg border-gray-300 shadow-sm focus:ring-blue-500 focus:border-blue-500"
                                        placeholder="Add tag (e.g. power tools) and press Enter"
                                    />
                                    <button type="button" onClick={handleAddTag} className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
                                        <Plus size={20} />
                                    </button>
                                </div>
                                <div className="flex flex-wrap gap-2">
                                    {formData.tags.map(tag => (
                                        <span key={tag} className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-sm font-medium">
                                            {tag}
                                            <button type="button" onClick={() => removeTag(tag)} className="text-blue-500 hover:text-blue-700">
                                                <X size={14} />
                                            </button>
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <div className="md:col-span-2">
                                <label className="block text-sm font-medium text-gray-700 mb-2">Item Photos</label>
                                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:bg-gray-50 transition-colors cursor-pointer">
                                    <Upload className="mx-auto h-12 w-12 text-gray-400 mb-3" />
                                    <p className="text-sm text-gray-600">
                                        <span className="font-semibold text-blue-600">Click to upload</span> or drag and drop
                                    </p>
                                    <p className="text-xs text-gray-500 mt-1">PNG, JPG up to 5MB</p>
                                </div>
                            </div>
                        </div>

                        <div className="pt-6 mt-6 border-t border-gray-100 flex justify-end gap-4">
                            <button type="button" onClick={() => navigate('/dashboard')} className="px-6 py-3 font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                                Cancel
                            </button>
                            <button
                                type="submit" disabled={loading}
                                className="px-6 py-3 font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 shadow-md hover:shadow-lg transition-all disabled:opacity-70 flex items-center justify-center min-w-[140px]"
                            >
                                {loading ? <Loader2 size={20} className="animate-spin" /> : 'List Resource'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default AddResource;
