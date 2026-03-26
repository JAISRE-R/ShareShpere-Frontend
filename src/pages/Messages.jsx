import React from 'react';
import { MessageSquare, Search } from 'lucide-react';

const Messages = () => {
    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 h-[calc(100vh-8rem)]">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex h-full">
                {/* Sidebar */}
                <div className="w-1/3 border-r border-gray-100 flex flex-col bg-gray-50/50">
                    <div className="p-4 border-b border-gray-100 bg-white">
                        <h2 className="text-xl font-bold text-gray-900 mb-4">Messages</h2>
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Search conversations..."
                                className="w-full pl-9 pr-4 py-2 bg-gray-100 border-transparent rounded-lg text-sm focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                            />
                        </div>
                    </div>
                    <div className="flex-grow overflow-y-auto p-2 space-y-1">
                        {/* Empty state for MVP */}
                        <div className="text-center p-8 text-sm text-gray-500">
                            <MessageSquare className="h-8 w-8 mx-auto mb-2 text-gray-300" />
                            No conversations yet
                        </div>
                    </div>
                </div>

                {/* Chat Area */}
                <div className="w-2/3 flex flex-col pt-16 items-center justify-center bg-white text-gray-400">
                    <MessageSquare size={48} className="mb-4 text-gray-200" />
                    <p className="text-lg font-medium text-gray-900 mb-1">Your Messages</p>
                    <p className="text-sm">Select a conversation to start chatting.</p>
                </div>
            </div>
        </div>
    );
};

export default Messages;
