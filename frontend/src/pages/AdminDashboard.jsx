import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import AuthContext from '../context/AuthContext';
import { motion } from 'framer-motion';
import { Shield, Users, Video, AlertTriangle } from 'lucide-react';

const AdminDashboard = () => {
    const { user } = useContext(AuthContext);
    const [videos, setVideos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchAllVideos = async () => {
            try {
                const token = localStorage.getItem('token');
                // Use the new Admin endpoint
                const { data } = await axios.get('/api/videos/admin', {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setVideos(data);
            } catch (err) {
                setError('Failed to load admin data. Are you an admin?');
            } finally {
                setLoading(false);
            }
        };

        if (user && user.role === 'admin') {
            fetchAllVideos();
        }
    }, [user]);

    if (!user || user.role !== 'admin') {
        return (
            <div className="flex h-[50vh] items-center justify-center text-center">
                <div className="space-y-4">
                    <Shield className="h-16 w-16 text-accent mx-auto" />
                    <h1 className="text-2xl font-bold text-white">Access Denied</h1>
                    <p className="text-textMuted">You do not have permission to view this page.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-8">
            <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-accent/10 border border-accent/20">
                    <Shield className="h-8 w-8 text-accent" />
                </div>
                <div>
                    <h1 className="text-3xl font-bold text-white">Admin Portal</h1>
                    <p className="text-textMuted">System-wide overview</p>
                </div>
            </div>

            {/* Stats Overview */}
            <div className="grid gap-6 md:grid-cols-3">
                <div className="rounded-xl border border-white/10 bg-surface/30 p-6">
                    <div className="flex items-center gap-4">
                        <Video className="h-8 w-8 text-primary" />
                        <div>
                            <p className="text-sm text-textMuted uppercase">Total Videos</p>
                            <p className="text-2xl font-bold text-white">{videos.length}</p>
                        </div>
                    </div>
                </div>
                <div className="rounded-xl border border-white/10 bg-surface/30 p-6">
                    <div className="flex items-center gap-4">
                        <Users className="h-8 w-8 text-secondary" />
                        <div>
                            <p className="text-sm text-textMuted uppercase">Unique Users</p>
                            <p className="text-2xl font-bold text-white">{new Set(videos.map(v => v.user?._id)).size}</p>
                        </div>
                    </div>
                </div>
                <div className="rounded-xl border border-white/10 bg-surface/30 p-6">
                    <div className="flex items-center gap-4">
                        <AlertTriangle className="h-8 w-8 text-accent" />
                        <div>
                            <p className="text-sm text-textMuted uppercase">Flagged Content</p>
                            <p className="text-2xl font-bold text-white">{videos.filter(v => v.status === 'flagged').length}</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Global Video List */}
            <div className="rounded-2xl border border-white/10 bg-surface/20 backdrop-blur-md overflow-hidden">
                <div className="p-6 border-b border-white/10">
                    <h2 className="text-xl font-semibold text-white">All User Uploads</h2>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-white/5 text-textMuted uppercase font-medium">
                            <tr>
                                <th className="px-6 py-4">Title</th>
                                <th className="px-6 py-4">User</th>
                                <th className="px-6 py-4">Status</th>
                                <th className="px-6 py-4">Date</th>
                                <th className="px-6 py-4">Size</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {videos.map((video) => (
                                <tr key={video._id} className="hover:bg-white/5 transition-colors">
                                    <td className="px-6 py-4 font-medium text-white">{video.title}</td>
                                    <td className="px-6 py-4 text-textMuted">
                                        {video.user?.email || 'Unknown'}
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize
                                            ${video.status === 'completed' ? 'bg-green-500/10 text-green-500' :
                                                video.status === 'processing' ? 'bg-cyan-500/10 text-cyan-500' :
                                                    video.status === 'flagged' ? 'bg-red-500/10 text-red-500' : 'bg-white/10 text-textMuted'}`}>
                                            {video.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-textMuted">
                                        {new Date(video.createdAt).toLocaleDateString()}
                                    </td>
                                    <td className="px-6 py-4 text-textMuted">
                                        {(video.fileSize / (1024 * 1024)).toFixed(2)} MB
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
