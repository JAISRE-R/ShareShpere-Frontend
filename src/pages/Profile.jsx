import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../api/axiosConfig';
import ResourceCard from '../components/ResourceCard';
import { User, MapPin, Mail, Phone, Star, Shield, Loader2 } from 'lucide-react';

const Profile = () => {
    const { user } = useAuth();
    const [profileData, setProfileData] = useState(null);
    const [userResources, setUserResources] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Mocking profile fetch for now since we don't have a specific /users/me endpoint
        // In a real app, this would be api.get('/users/me')
        const fetchProfileData = async () => {
            try {
                if (user?.id) {
                    const resResponse = await api.get(`/resources/user/${user.id}`);
                    setUserResources(resResponse.data);
                }
                // Simulate network delay and profile load
                setTimeout(() => {
                    setProfileData({ ...user, bio: "Avid DIYer and book lover.", rating: 4.8, joined: "March 2024" });
                    setLoading(false);
                }, 600);
            } catch (err) {
                console.error("Failed to fetch profile", err);
                setLoading(false);
            }
        };
        fetchProfileData();
    }, [user]);

    if (loading) return <div className="flex justify-center items-center h-96"><Loader2 className="h-10 w-10 text-blue-600 animate-spin" /></div>;

    if (!profileData) return <div className="text-center p-12 text-gray-500">Please log in to view your profile.</div>;

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden mb-8">
                <div className="h-32 bg-gradient-to-r from-blue-400 to-indigo-500"></div>
                <div className="px-8 pb-8 relative">
                    <div className="flex justify-between items-end -mt-12 mb-6">
                        <div className="h-24 w-24 rounded-full bg-white p-1 shadow-lg">
                            <div className="h-full w-full rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold text-3xl border border-gray-100">
                                {profileData.name?.charAt(0)}
                            </div>
                        </div>
                        <button className="bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-sm">
                            Edit Profile
                        </button>
                    </div>

                    <div className="flex flex-col md:flex-row gap-8">
                        <div className="md:w-1/3">
                            <h1 className="text-2xl font-bold text-gray-900 mb-1 flex items-center gap-2">
                                {profileData.name} <Shield className="text-blue-500 h-5 w-5" />
                            </h1>
                            <div className="flex items-center gap-1 text-amber-500 font-medium text-sm mb-4">
                                <Star className="h-4 w-4 fill-current" /> {profileData.rating} Rating
                            </div>

                            <p className="text-gray-600 mb-6">{profileData.bio}</p>

                            <div className="space-y-3 text-sm text-gray-600">
                                <div className="flex items-center gap-3">
                                    <Mail className="h-4 w-4 text-gray-400" /> {profileData.email}
                                </div>
                                <div className="flex items-center gap-3">
                                    <MapPin className="h-4 w-4 text-gray-400" /> Seattle, WA
                                </div>
                                <div className="flex items-center gap-3">
                                    <User className="h-4 w-4 text-gray-400" /> Member since {profileData.joined}
                                </div>
                            </div>
                        </div>

                        <div className="md:w-2/3 border-t md:border-t-0 md:border-l border-gray-100 pt-6 md:pt-0 md:pl-8">
                            <h2 className="text-lg font-bold text-gray-900 mb-4">My Public Listings</h2>
                            {userResources.length > 0 ? (
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    {userResources.map(res => <ResourceCard key={res.id} resource={res} />)}
                                </div>
                            ) : (
                                <div className="bg-gray-50 rounded-xl p-8 text-center text-gray-500">
                                    No public listings yet.
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;
