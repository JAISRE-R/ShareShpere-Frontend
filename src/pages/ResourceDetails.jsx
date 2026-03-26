import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../api/axiosConfig';
import { useAuth } from '../context/AuthContext';
import { MapPin, User, Clock, Eye, AlertCircle, Loader2, MessageSquare, ShieldCheck, ArrowLeft } from 'lucide-react';

const ResourceDetails = () => {
    const { id } = useParams();
    const { user, isAuthenticated } = useAuth();
    const [resource, setResource] = useState(null);
    const [loading, setLoading] = useState(true);
    const [requestLoading, setRequestLoading] = useState(false);
    const [error, setError] = useState('');
    const [successMsg, setSuccessMsg] = useState('');
    const [borrowMsg, setBorrowMsg] = useState('Hi! I would like to borrow this item.');

    useEffect(() => {
        const fetchResource = async () => {
            try {
                const response = await api.get(`/resources/${id}`);
                setResource(response.data);
            } catch (err) {
                setError('Failed to load resource details.');
            } finally {
                setLoading(false);
            }
        };
        fetchResource();
    }, [id]);

    const handleBorrowRequest = async () => {
        if (!isAuthenticated) return;
        setRequestLoading(true);
        setError('');

        // Simple dates for MVP: from today up to 3 days
        const start = new Date();
        const end = new Date();
        end.setDate(end.getDate() + 3);

        try {
            await api.post('/requests', {
                resourceId: resource.id,
                message: borrowMsg,
                startDate: start.toISOString().split('T')[0],
                endDate: end.toISOString().split('T')[0],
                pickupMethod: 'In-person pickup'
            });
            setSuccessMsg('Borrow request sent successfully to the owner!');
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to send borrow request.');
        } finally {
            setRequestLoading(false);
        }
    };

    if (loading) return <div className="flex justify-center items-center h-96"><Loader2 className="h-10 w-10 text-blue-600 animate-spin" /></div>;

    if (error && !resource) return <div className="text-center p-12 text-red-500 font-medium">{error}</div>;

    if (!resource) return <div className="text-center p-12">Resource not found</div>;

    const isOwner = user?.id === resource.ownerId;
    const isAvailable = resource.availabilityStatus === 'AVAILABLE';

    const gradients = [
        'bg-gradient-to-br from-blue-400 to-indigo-500',
        'bg-gradient-to-br from-green-400 to-emerald-600',
        'bg-gradient-to-br from-cyan-400 to-blue-500'
    ];
    const randomGradient = gradients[resource.id % gradients.length];
    const hasImage = resource.images && resource.images.length > 0;

    return (
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <Link to="/" className="inline-flex items-center gap-2 text-gray-500 hover:text-blue-600 mb-6 font-medium transition-colors">
                <ArrowLeft size={18} /> Back to Browse
            </Link>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col md:flex-row">
                {/* Image Section */}
                <div className="w-full md:w-1/2 lg:w-3/5 relative min-h-[300px] md:min-h-[400px]">
                    {hasImage ? (
                        <img src={resource.images[0]} alt={resource.title} className="absolute inset-0 w-full h-full object-cover" />
                    ) : (
                        <div className={`absolute inset-0 ${randomGradient} flex items-center justify-center`}>
                            <span className="text-white/50 text-6xl font-black uppercase tracking-widest">{resource.category}</span>
                        </div>
                    )}
                    <div className="absolute top-4 left-4">
                        <span className={`px-3 py-1.5 text-sm font-bold rounded-full shadow-lg backdrop-blur-md
                            ${resource.availabilityStatus === 'AVAILABLE' ? 'bg-green-100/95 text-green-800' : 'bg-gray-100/95 text-gray-800'}`}>
                            {resource.availabilityStatus}
                        </span>
                    </div>
                </div>

                {/* Details Section */}
                <div className="w-full md:w-1/2 lg:w-2/5 p-8 flex flex-col">
                    <div className="flex justify-between items-start mb-4">
                        <span className="bg-blue-50 text-blue-700 text-xs font-bold px-2.5 py-1 rounded tracking-wider uppercase">{resource.category}</span>
                        <div className="flex items-center gap-1.5 flex-wrap text-sm text-gray-400">
                            <Eye size={16} /> {resource.viewCount} views
                        </div>
                    </div>

                    <h1 className="text-3xl font-extrabold text-gray-900 mb-2">{resource.title}</h1>

                    <div className="flex items-center gap-4 text-sm text-gray-500 mb-6 py-4 border-y border-gray-100">
                        <div className="flex items-center gap-1.5">
                            <MapPin size={16} className="text-blue-500" />
                            {resource.location}
                        </div>
                        <div className="flex items-center gap-1.5">
                            <ShieldCheck size={16} className="text-green-500" />
                            Condition: {resource.condition || 'Used'}
                        </div>
                    </div>

                    <div className="prose prose-sm md:prose-base text-gray-600 mb-8 flex-grow">
                        <p className="whitespace-pre-line">{resource.description}</p>
                    </div>

                    {/* Owner Info */}
                    <div className="bg-gray-50 rounded-xl p-4 mb-8 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold text-lg">
                                {resource.ownerName?.charAt(0)}
                            </div>
                            <div>
                                <p className="text-sm font-bold text-gray-900">{resource.ownerName}</p>
                                <p className="text-xs text-gray-500">Resource Owner</p>
                            </div>
                        </div>
                        <button className="p-2 text-gray-400 hover:text-blue-600 transition-colors bg-white rounded-full shadow-sm">
                            <MessageSquare size={18} />
                        </button>
                    </div>

                    {/* Action Area */}
                    {/* Action Area */}
<div className="mt-auto">

    {error && (
        <div className="text-red-500 text-sm mb-3 flex gap-2 items-center">
            <AlertCircle size={16} />
            {error}
        </div>
    )}

    {successMsg && (
        <div className="text-green-600 text-sm mb-3 font-medium flex gap-2 items-center">
            <ShieldCheck size={16} />
            {successMsg}
        </div>
    )}

    {/* If user is not logged in */}
    {!isAuthenticated && (
        <Link
            to="/login"
            className="block w-full text-center bg-gray-900 hover:bg-gray-800 text-white font-medium py-3 rounded-lg transition-colors"
        >
            Log in to request
        </Link>
    )}

    {/* If logged-in user owns the resource */}
    {isAuthenticated && isOwner && (
        <Link
            to={`/resources/edit/${resource.id}`}
            className="block w-full text-center bg-yellow-500 hover:bg-yellow-600 text-white font-medium py-3 rounded-lg transition-colors"
        >
            Edit Resource
        </Link>
    )}

    {/* If logged-in user is not owner and item is available */}
    {isAuthenticated && !isOwner && isAvailable && (
        <div className="space-y-3">
            <textarea
                value={borrowMsg}
                onChange={(e) => setBorrowMsg(e.target.value)}
                className="w-full text-sm rounded-lg border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                rows="2"
                placeholder="Message to owner..."
            />

            <button
                onClick={handleBorrowRequest}
                disabled={requestLoading}
                className="w-full flex justify-center items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 rounded-lg shadow-md hover:shadow-lg transition-all disabled:opacity-70"
            >
                {requestLoading && (
                    <Loader2 size={18} className="animate-spin" />
                )}
                Send Borrow Request
            </button>
        </div>
    )}

    {/* If item is unavailable */}
    {isAuthenticated && !isOwner && !isAvailable && (
        <button
            disabled
            className="w-full bg-gray-100 text-gray-500 cursor-not-allowed font-medium py-3 rounded-lg"
        >
            Currently Unavailable
        </button>
    )}

</div>
                </div>
            </div>
        </div>
    );
};

export default ResourceDetails;
