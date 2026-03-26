import React from 'react';
import { Share2, Heart } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-white border-t border-gray-200 mt-auto">
            <div className="max-w-7xl mx-auto py-8 text-center text-gray-500">
                <div className="flex justify-center items-center gap-2 mb-4">
                    <div className="bg-blue-100 p-1.5 rounded text-blue-600">
                        <Share2 size={20} />
                    </div>
                    <span className="text-xl font-bold text-gray-800">ShareSphere</span>
                </div>
                <p className="text-sm mb-4">
                    Building a sustainable community through sharing.
                </p>
                <div className="flex justify-center items-center gap-1 text-sm">
                    <span>Made with</span>
                    <Heart size={14} className="text-red-500 fill-current" />
                    <span>for local communities.</span>
                </div>
                <div className="mt-8 text-xs text-gray-400">
                    &copy; {new Date().getFullYear()} ShareSphere. All rights reserved.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
