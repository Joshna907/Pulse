import { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthContext from '../context/AuthContext';
import axios from 'axios';
import { io } from 'socket.io-client';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, Video, HardDrive, Play, Download, Trash2, MoreVertical, FileVideo, Loader2, CheckCircle2, XCircle, AlertCircle, Clock } from 'lucide-react';
import StatCard from '../components/StatCard';

const Dashboard = () => {
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();
    const [videos, setVideos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [activeMenu, setActiveMenu] = useState(null);

    useEffect(() => {
        fetchVideos();

        // Connect to Socket.io
        const socket = io('/', {
            path: '/socket.io', // Standard path
            transports: ['websocket'],
        });

        socket.on('connect', () => {
            console.log('Connected to socket server');
        });

        // Cleanup on unmount
        return () => {
            socket.disconnect();
        };
    }, []);

    // Effect to listen for updates on specific videos
    useEffect(() => {
        const socket = io('/');

        // Helper to update a specific video in the list
        const updateVideoState = (videoId, data) => {
            setVideos(prevVideos => prevVideos.map(v =>
                v._id === videoId ? { ...v, status: data.status, progress: data.progress } : v
            ));
        };

        // We need to listen for events for *each* processing video
        // Ideally, we'd join a room, but for now we listen for specific events as per backend logic
        videos.forEach(video => {
            if (video.status === 'processing' || video.status === 'pending') {
                socket.on(`video_status_${video._id}`, (data) => {
                    updateVideoState(video._id, data);
                });
            }
        });

        return () => {
            socket.disconnect();
        };
    }, [videos]); // Re-run when videos list changes (e.g. initial fetch)


    const fetchVideos = async () => {
        try {
            const token = localStorage.getItem('token');
            const { data } = await axios.get('/api/videos', { headers: { Authorization: `Bearer ${token}` } });
            setVideos(data);
        } catch (err) {
            setError('Failed to load videos');
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (videoId) => {
        if (!window.confirm('Delete this video?')) return;
        try {
            const token = localStorage.getItem('token');
            await axios.delete(`/api/videos/${videoId}`, { headers: { Authorization: `Bearer ${token}` } });
            setVideos(videos.filter(v => v._id !== videoId));
        } catch (err) {
            // alert('Failed to delete video'); // Suppress for now or show UI toast
        }
    };

    const stats = [
        { icon: Video, label: 'Total Videos', value: videos.length, color: 'primary', glow: 'shadow-glow-violet' },
        { icon: Loader2, label: 'Processing', value: videos.filter(v => v.status === 'processing').length, color: 'secondary', glow: 'shadow-glow-cyan' },
        { icon: CheckCircle2, label: 'Completed', value: videos.filter(v => v.status === 'completed').length, color: 'green-500', glow: '' },
        { icon: HardDrive, label: 'Storage Used', value: `${(videos.reduce((acc, v) => acc + (v.size || 0), 0) / (1024 * 1024 * 1024)).toFixed(2)} GB`, color: 'primary', glow: 'shadow-glow-violet' }
    ];

    const statusBadges = {
        processing: { color: 'secondary', icon: Loader2, label: 'Processing', glow: 'shadow-glow-cyan' },
        pending: { color: 'secondary', icon: Loader2, label: 'Pending', glow: 'shadow-glow-cyan' },
        completed: { color: 'green-500', icon: CheckCircle2, label: 'Completed', glow: '' },
        flagged: { color: 'accent', icon: AlertCircle, label: 'Flagged', glow: '' },
        failed: { color: 'accent', icon: XCircle, label: 'Failed', glow: '' }
    };

    const formatDate = (dateString) => new Date(dateString).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    const formatDuration = (seconds) => seconds ? `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}` : 'N/A';

    const VideoCard = ({ video, index }) => {
        const status = statusBadges[video.status] || statusBadges.processing;

        return (
            <motion.div key={video._id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ delay: index * 0.05 }} className="group relative overflow-hidden rounded-2xl border border-white/10 bg-surface/30 backdrop-blur-glass shadow-glass hover:shadow-glow-violet transition-all">
                <div className="relative aspect-video bg-surfaceHighlight/50 overflow-hidden">
                    {video.thumbnail ? <img src={video.thumbnail} alt={video.title} className="w-full h-full object-cover" /> : <div className="w-full h-full flex items-center justify-center"><FileVideo className="h-12 w-12 text-textMuted/50" /></div>}
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <motion.div
                            whileHover={{ scale: 1.1 }}
                            className="rounded-full bg-primary/90 p-4 shadow-glow-violet cursor-pointer"
                            onClick={() => navigate(`/watch/${video._id}`)}
                        >
                            <Play className="h-6 w-6 text-white fill-white" />
                        </motion.div>
                    </div>
                    <div className="absolute top-3 left-3">
                        <span className={`inline-flex items-center gap-1.5 rounded-full bg-${status.color === 'green-500' ? 'green-500/90' : status.color === 'accent' ? 'red-500/90' : 'cyan-500/90'} backdrop-blur-sm px-3 py-1 text-xs font-medium text-white ${status.glow}`}>
                            <status.icon className={`h-3 w-3 ${video.status === 'processing' ? 'animate-spin' : ''}`} />
                            {video.status === 'processing' ? `${video.progress || 0}%` : status.label}
                        </span>
                    </div>
                    {video.duration && <div className="absolute bottom-3 right-3"><span className="inline-block rounded-md bg-black/80 backdrop-blur-sm px-2 py-1 text-xs font-medium text-white">{formatDuration(video.duration)}</span></div>}
                </div>
                <div className="p-5">
                    <div className="flex items-start justify-between gap-3 mb-3">
                        <div className="min-w-0 flex-1">
                            <h3 className="font-semibold text-white truncate mb-1">{video.title}</h3>
                            <p className="text-xs text-textMuted flex items-center gap-1"><Clock className="h-3 w-3" /> {formatDate(video.uploadDate || video.createdAt)}</p>
                        </div>
                        <div className="relative">
                            <button onClick={() => setActiveMenu(activeMenu === video._id ? null : video._id)} className="rounded-lg p-2 text-textMuted hover:bg-white/10 hover:text-white transition-all">
                                <MoreVertical className="h-4 w-4" />
                            </button>
                            {activeMenu === video._id && (
                                <motion.div initial={{ opacity: 0, scale: 0.95, y: -10 }} animate={{ opacity: 1, scale: 1, y: 0 }} className="absolute right-0 mt-2 w-48 rounded-xl border border-white/10 bg-surface/95 backdrop-blur-xl shadow-glass p-2 z-10">
                                    <button onClick={() => navigate(`/watch/${video._id}`)} className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-textMuted hover:bg-white/10 hover:text-white transition-all">
                                        <Play className="h-4 w-4" /> Watch
                                    </button>
                                    <div className="my-1 h-px bg-white/10" />
                                    <button onClick={() => handleDelete(video._id)} className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-accent hover:bg-accent/10 transition-all">
                                        <Trash2 className="h-4 w-4" /> Delete
                                    </button>
                                </motion.div>
                            )}
                        </div>
                    </div>
                    {/* Status Bar for Processing Videos */}
                    {video.status === 'processing' && (
                        <div className="mt-2 h-1.5 w-full bg-surfaceHighlight rounded-full overflow-hidden">
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${video.progress || 0}%` }}
                                className="h-full bg-secondary shadow-glow-cyan"
                            />
                        </div>
                    )}
                </div>
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none rounded-2xl" />
            </motion.div>
        );
    };

    return (
        <div className="space-y-8">
            <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="flex items-start justify-between">
                <div className="space-y-1">
                    <h1 className="text-4xl font-bold tracking-tight text-white">Dashboard</h1>
                    <p className="text-textMuted text-lg">Your video analytics at a glance</p>
                </div>
                <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => navigate('/upload')} className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-primary to-primary/80 px-6 py-3 text-sm font-semibold text-white shadow-glow-violet hover:shadow-glow-violet-lg transition-all">
                    <Upload className="h-4 w-4" /> Upload Video
                </motion.button>
            </motion.div>

            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="space-y-4">
                <div className="flex items-center justify-between">
                    <h2 className="text-2xl font-bold text-white">My Videos</h2>
                    <p className="text-sm text-textMuted">{videos.length} total</p>
                </div>

                {error && <div className="rounded-xl bg-accent/10 p-4 text-sm text-accent border border-accent/30 flex items-center gap-3"><AlertCircle className="h-5 w-5" /> {error}</div>}

                {loading ? (
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {[...Array(6)].map((_, i) => (
                            <div key={i} className="rounded-2xl border border-white/5 bg-surface/30 backdrop-blur-glass overflow-hidden">
                                <div className="aspect-video bg-surfaceHighlight/30 animate-pulse" />
                                <div className="p-5 space-y-3">
                                    <div className="h-5 bg-surfaceHighlight/50 rounded animate-pulse" />
                                    <div className="h-4 bg-surfaceHighlight/30 rounded w-2/3 animate-pulse" />
                                </div>
                            </div>
                        ))}
                    </div>
                ) : videos.length === 0 ? (
                    <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="rounded-2xl border border-white/10 bg-surface/30 backdrop-blur-glass shadow-glass p-16 text-center">
                        <div className="mx-auto w-16 h-16 rounded-2xl bg-surfaceHighlight/50 flex items-center justify-center mb-6"><FileVideo className="h-8 w-8 text-textMuted" /></div>
                        <h3 className="text-xl font-semibold text-white mb-2">No videos yet</h3>
                        <p className="text-textMuted mb-6">Upload your first video to get started with AI analytics</p>
                        <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => navigate('/upload')} className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-primary to-primary/80 px-6 py-3 text-sm font-semibold text-white shadow-glow-violet hover:shadow-glow-violet-lg transition-all">
                            <Upload className="h-4 w-4" /> Upload Video
                        </motion.button>
                    </motion.div>
                ) : (
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        <AnimatePresence>{videos.map((video, index) => <VideoCard key={video._id} video={video} index={index} />)}</AnimatePresence>
                    </div>
                )}
            </motion.div>

            {activeMenu && <div className="fixed inset-0 z-0" onClick={() => setActiveMenu(null)} />}
        </div>
    );
};

export default Dashboard;
