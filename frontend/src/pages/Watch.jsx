import { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import AuthContext from '../context/AuthContext';
import { ArrowLeft, Loader2, AlertCircle, FileVideo } from 'lucide-react';
import { motion } from 'framer-motion';

const Watch = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useContext(AuthContext);
    const [video, setVideo] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchVideo = async () => {
            try {
                const token = localStorage.getItem('token');
                // We might need a specific endpoint for single video details, usually GET /api/videos/:id
                // But the current controller only has GET /api/videos (all).
                // Let's assume for now we filter from the list or add a new endpoint.
                // OPTIMIZATION: Ideally backend should have GET /api/videos/:id.
                // WORKAROUND: Fetch all and find (not efficient but works for MVP).
                // BETTER WORKAROUND: Just use the stream URL and minimal info if we can't fetch details.

                // Let's try to fetch list and find locally for now, assuming the user just came from dashboard.
                // If we refresh, this is heavy. 
                // Let's check backend routes again. 
                // backend/routes/video.js only has GET / (all) and GET /stream/:id.
                // So we have to fetch all.

                const { data } = await axios.get('/api/videos', { headers: { Authorization: `Bearer ${token}` } });
                const foundVideo = data.find(v => v._id === id);

                if (foundVideo) {
                    setVideo(foundVideo);
                } else {
                    setError('Video not found');
                }
            } catch (err) {
                setError('Failed to load video details');
            } finally {
                setLoading(false);
            }
        };

        fetchVideo();
    }, [id]);

    if (loading) return (
        <div className="flex h-[50vh] items-center justify-center">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
    );

    if (error || !video) return (
        <div className="flex h-[50vh] flex-col items-center justify-center space-y-4 text-center">
            <AlertCircle className="h-12 w-12 text-accent" />
            <h2 className="text-xl font-semibold text-white">{error || 'Video not found'}</h2>
            <button onClick={() => navigate('/dashboard')} className="text-primary hover:underline">
                Back to Dashboard
            </button>
        </div>
    );

    return (
        <div className="max-w-5xl mx-auto space-y-6">
            <button
                onClick={() => navigate('/dashboard')}
                className="flex items-center gap-2 text-textMuted hover:text-white transition-colors"
            >
                <ArrowLeft className="h-4 w-4" /> Back to Dashboard
            </button>

            <div className="space-y-4">
                <div className="aspect-video w-full rounded-2xl overflow-hidden bg-black border border-white/10 shadow-2xl relative group">
                    <video
                        controls
                        autoPlay
                        className="w-full h-full object-contain"
                        poster={video.thumbnail}
                    >
                        <source src={`http://localhost:5000/api/videos/stream/${id}?token=${localStorage.getItem('token')}`} type="video/mp4" />
                    </video>
                </div>

                <div className="space-y-2">
                    <h1 className="text-2xl font-bold text-white">{video.title}</h1>
                    <div className="flex items-center gap-4 text-sm text-textMuted">
                        <span>{new Date(video.uploadDate || video.createdAt).toLocaleDateString()}</span>
                        <span>•</span>
                        <span>{(video.fileSize / (1024 * 1024)).toFixed(2)} MB</span>
                    </div>
                    {video.description && (
                        <div className="rounded-xl bg-surfaceHighlight/30 p-4 border border-white/5">
                            <p className="text-gray-300 leading-relaxed">{video.description}</p>
                        </div>
                    )}
                </div>

                {/* Analytics Section (Placeholder for "what more output") */}
                <div className="grid gap-6 sm:grid-cols-3">
                    <div className="rounded-xl border border-white/10 bg-surface/30 p-5 backdrop-blur-sm">
                        <p className="text-xs text-textMuted uppercase tracking-wider mb-1">Status</p>
                        <p className="text-lg font-semibold text-white capitalize">{video.status}</p>
                    </div>
                    <div className="rounded-xl border border-white/10 bg-surface/30 p-5 backdrop-blur-sm">
                        <p className="text-xs text-textMuted uppercase tracking-wider mb-1">Views</p>
                        <p className="text-lg font-semibold text-white">{video.analytics?.views || 0}</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Watch;
