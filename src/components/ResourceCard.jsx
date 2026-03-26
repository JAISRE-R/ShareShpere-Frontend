import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, User, Clock, Eye, Package } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const ResourceCard = ({ resource }) => {
    const { user } = useAuth();
    // Generate a random gradient class for placeholder image if none uploaded
    const gradients = [
        'bg-gradient-to-br from-blue-400 to-indigo-500',
        'bg-gradient-to-br from-green-400 to-emerald-600',
        'bg-gradient-to-br from-purple-400 to-fuchsia-500',
        'bg-gradient-to-br from-orange-400 to-rose-500',
        'bg-gradient-to-br from-cyan-400 to-blue-500'
    ];
    const randomGradient = gradients[resource.id % gradients.length];

    const hasImages = resource.images && resource.images.length > 0;

    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-all duration-300 group flex flex-col h-full">
            <Link to={`/resources/${resource.id}`} className="block relative aspect-video overflow-hidden">
                {hasImages ? (
                    <img
                        src={resource.images[0]}
                        alt={resource.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                ) : (
                    <div className={`w-full h-full ${randomGradient} flex items-center justify-center group-hover:scale-105 transition-transform duration-500`}>
                        <Package size={48} className="text-white opacity-50" />
                    </div>
                )}

                <div className="absolute top-3 right-3">
                    <span className={`px-2.5 py-1 text-xs font-semibold rounded-full shadow-sm backdrop-blur-md
                        ${resource.availabilityStatus === 'AVAILABLE' ? 'bg-green-100/90 text-green-800' :
                            resource.availabilityStatus === 'BORROWED' ? 'bg-amber-100/90 text-amber-800' :
                                'bg-gray-100/90 text-gray-800'}`}>
                        {resource.availabilityStatus}
                    </span>
                </div>
            </Link>

            <div className="p-5 flex flex-col flex-grow">
                <div className="flex justify-between items-start mb-2">
                    <span className="text-xs font-semibold text-blue-600 uppercase tracking-wider">{resource.category}</span>
                    <span className="text-xs text-gray-400 flex items-center gap-1">
                        <Eye size={12} /> {resource.viewCount}
                    </span>
                </div>

                <Link to={`/resources/${resource.id}`} className="block mb-2 flex-grow">
                    <h3 className="text-lg font-bold text-gray-900 line-clamp-2 group-hover:text-blue-600 transition-colors">
                        {resource.title}
                    </h3>
                </Link>

                <p className="text-sm text-gray-500 line-clamp-2 mb-4 flex-grow">
                    {resource.description}
                </p>

                <div className="pt-4 border-t border-gray-100 mt-auto space-y-2">
                    <div className="flex items-center text-xs text-gray-500 gap-4">
                        <div className="flex items-center gap-1.5 w-1/2">
                            <User size={14} className="text-gray-400" />
                            <span className="truncate">{resource.ownerName}</span>
                        </div>
                        <div className="flex items-center gap-1.5 w-1/2">
                            <MapPin size={14} className="text-gray-400" />
                            <span className="truncate">{resource.location}</span>
                        </div>
                    </div>
                    <div className="flex items-center text-xs text-gray-400 gap-1.5">
                        <Clock size={14} />
                        <span>Listed {new Date(resource.dateListed).toLocaleDateString()}</span>
                    </div>

                    <div className="flex gap-2 pt-3 mt-1 border-t border-gray-50">
                        <Link
                            to={`/resources/${resource.id}`}
                            className="text-xs px-4 py-1.5 bg-gray-100 text-gray-700 font-medium rounded-lg hover:bg-gray-200 transition-colors"
                        >
                            View Details
                        </Link>

                        {user?.id === resource.ownerId && (
                            <Link
                                to={`/resources/edit/${resource.id}`}
                                className="text-xs px-4 py-1.5 bg-blue-50 text-blue-700 font-medium rounded-lg border border-blue-100 hover:bg-blue-100 transition-colors ml-auto"
                            >
                                Edit / Manage
                            </Link>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ResourceCard;
