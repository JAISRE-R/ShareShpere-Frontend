import React, { useState, useEffect } from 'react';
import api from '../api/axiosConfig';
import ResourceCard from '../components/ResourceCard';
import { Search, SlidersHorizontal, Loader2, AlertCircle } from 'lucide-react';

const Home = () => {
    const [resources, setResources] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [category, setCategory] = useState('');
    const [error, setError] = useState('');

    const categories = ['Tools', 'Books', 'Electronics', 'Sports', 'Home', 'Other'];

    const fetchResources = async () => {
        setLoading(true);
        setError('');
        try {
            let url = '/resources?status=AVAILABLE';
            if (searchQuery) url += `&keyword=${searchQuery}`;
            if (category) url += `&category=${category}`;

            const response = await api.get(url);
            setResources(response.data.content || response.data || []);
        } catch (err) {
            console.error('Failed to fetch resources', err);
            setError('Could not connect to the server to load resources.');
            // Fallback empty to prevent crash
            setResources([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        // debounce search
        const delayDebounceFn = setTimeout(() => {
            fetchResources();
        }, 500);

        return () => clearTimeout(delayDebounceFn);
    }, [searchQuery, category]);

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* Search and Hero Section */}
            <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl shadow-lg p-8 md:p-12 mb-10 text-white text-center">
                <h1 className="text-4xl md:text-5xl font-extrabold mb-4">Borrow what you need.</h1>
                <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">Join the community sharing platform where neighbors lend tools, books, and gear.</p>

                <div className="max-w-3xl mx-auto flex flex-col sm:flex-row gap-4">
                    <div className="relative flex-grow">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                            <Search className="h-5 w-5 text-gray-400" />
                        </div>
                        <input
                            type="text"
                            placeholder="What are you looking for?"
                            className="block w-full pl-11 pr-4 py-4 rounded-xl text-gray-900 border-0 focus:ring-2 focus:ring-blue-500 shadow-sm"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                </div>
            </div>

            {/* Filters */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
                <h2 className="text-2xl font-bold text-gray-900">Available Near You</h2>
                <div className="flex items-center gap-3 w-full sm:w-auto overflow-x-auto pb-2 sm:pb-0">
                    <button
                        onClick={() => setCategory('')}
                        className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${category === '' ? 'bg-gray-900 text-white' : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'}`}
                    >
                        All
                    </button>
                    {categories.map(cat => (
                        <button
                            key={cat}
                            onClick={() => setCategory(cat)}
                            className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${category === cat ? 'bg-gray-900 text-white' : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'}`}
                        >
                            {cat}
                        </button>
                    ))}
                    <button className="px-4 py-2 rounded-full text-sm font-medium bg-white text-gray-600 border border-gray-200 hover:bg-gray-50 flex items-center gap-2 transition-colors ml-auto sm:ml-0">
                        <SlidersHorizontal size={16} /> Filters
                    </button>
                </div>
            </div>

            {error && (
                <div className="mb-8 bg-red-50 border border-red-200 p-4 rounded-lg flex items-start gap-3">
                    <AlertCircle className="h-5 w-5 text-red-500 mt-0.5 flex-shrink-0" />
                    <div className="text-sm text-red-800">
                        {error}
                    </div>
                </div>
            )}

            {/* Resource Grid */}
            {loading ? (
                <div className="flex justify-center items-center py-24">
                    <Loader2 className="h-10 w-10 text-blue-600 animate-spin" />
                </div>
            ) : resources.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {resources.map((resource) => (
                        <ResourceCard key={resource.id} resource={resource} />
                    ))}
                </div>
            ) : (
                <div className="text-center py-24 bg-white rounded-2xl border border-gray-100 shadow-sm">
                    <Search className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900">No resources found</h3>
                    <p className="text-gray-500 mt-1">Try adjusting your search or category filters.</p>
                </div>
            )}
        </div>
    );
};

export default Home;
