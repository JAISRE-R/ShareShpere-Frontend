import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../api/axiosConfig';
import { Package, Inbox, Share2, Activity, PlusCircle, AlertCircle, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import ResourceCard from '../components/ResourceCard';

const Dashboard = () => {
    const { user } = useAuth();
    const [stats, setStats] = useState({ totalItems: 0, pendingRequests: 0, borrowedItems: 0 });
    const [myResources, setMyResources] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                // In a real app, you might have a dedicated dashboard endpoint.
                // Here we'll fetch my resources as an example.
                const resResponse = await api.get(`/resources/user/${user.id}`);
                setMyResources(resResponse.data);

                const incRequestsRes = await api.get('/requests/incoming');
                const pendingCount = incRequestsRes.data.filter(r => r.status === 'PENDING').length;

                setStats({
                    totalItems: resResponse.data.length,
                    pendingRequests: pendingCount,
                    borrowedItems: resResponse.data.filter(r => r.availabilityStatus === 'BORROWED').length
                });
            } catch (err) {
                console.error('Error fetching dashboard data:', err);
                setError('Could not load dashboard data. Assuming backend is not connected yet.');
            } finally {
                setLoading(false);
            }
        };

        if (user) {
            fetchDashboardData();
        }
    }, [user]);

    if (loading) {
        return (
            <div className="flex justify-center items-center h-64">
                <Loader2 className="h-8 w-8 text-blue-600 animate-spin" />
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
                    <p className="text-gray-500 mt-1">Welcome back, {user?.name}</p>
                </div>
                <Link to="/resources/new" className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-all shadow-md hover:shadow-lg flex items-center gap-2">
                    <PlusCircle size={18} /> Add New Resource
                </Link>
            </div>

            {error && (
                <div className="mb-8 bg-yellow-50 border border-yellow-200 p-4 rounded-lg flex items-start gap-3">
                    <AlertCircle className="h-5 w-5 text-yellow-600 mt-0.5 flex-shrink-0" />
                    <div className="text-sm text-yellow-800">
                        {error} This often happens during setup when the local backend server is not running or hasn't finished compiling.
                    </div>
                </div>
            )}

            {/* Stats Overview */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col">
                    <div className="flex items-center justify-between mb-4">
                        <div className="bg-blue-50 p-3 rounded-lg text-blue-600">
                            <Package size={24} />
                        </div>
                        <span className="text-3xl font-bold text-gray-900">{stats.totalItems}</span>
                    </div>
                    <h3 className="text-lg font-medium text-gray-900">My Listed Items</h3>
                    <p className="text-sm text-gray-500 mt-1">Resources you've shared</p>
                </div>

                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col">
                    <div className="flex items-center justify-between mb-4">
                        <div className="bg-amber-50 p-3 rounded-lg text-amber-600">
                            <Inbox size={24} />
                        </div>
                        <span className="text-3xl font-bold text-gray-900">{stats.pendingRequests}</span>
                    </div>
                    <h3 className="text-lg font-medium text-gray-900">Pending Requests</h3>
                    <p className="text-sm text-gray-500 mt-1">People waiting to borrow</p>
                </div>

                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col">
                    <div className="flex items-center justify-between mb-4">
                        <div className="bg-green-50 p-3 rounded-lg text-green-600">
                            <Share2 size={24} />
                        </div>
                        <span className="text-3xl font-bold text-gray-900">{stats.borrowedItems}</span>
                    </div>
                    <h3 className="text-lg font-medium text-gray-900">Currently Lent Out</h3>
                    <p className="text-sm text-gray-500 mt-1">Items currently being borrowed</p>
                </div>
            </div>

            {/* My Resources Tab Content */}
            <div>
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                        <Activity size={20} className="text-blue-600" />
                        My Latest Listings
                    </h2>
                    <Link to="/profile/me" className="text-sm font-medium text-blue-600 hover:text-blue-800">
                        View all
                    </Link>
                </div>

                {myResources.length === 0 && !error ? (
                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-12 text-center">
                        <div className="mx-auto w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-4">
                            <Package size={32} className="text-gray-400" />
                        </div>
                        <h3 className="text-lg font-medium text-gray-900 mb-1">No items listed yet</h3>
                        <p className="text-gray-500 mb-6">Start sharing your resources with the community today.</p>
                        <Link to="/resources/new" className="inline-flex items-center gap-2 text-white bg-blue-600 hover:bg-blue-700 font-medium px-5 py-2.5 rounded-lg transition-colors">
                            <PlusCircle size={18} />
                            List your first item
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {myResources.slice(0, 4).map(resource => (
                            <ResourceCard key={resource.id} resource={resource} />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Dashboard;
