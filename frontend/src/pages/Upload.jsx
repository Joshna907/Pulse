import { useState, useContext } from 'react';
import axios from 'axios';
import AuthContext from '../context/AuthContext';
import { UploadCloud, FileVideo, X, Loader2, AlertCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const Upload = () => {
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();
    const [file, setFile] = useState(null);
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [uploading, setUploading] = useState(false);
    const [progress, setProgress] = useState(0);
    const [error, setError] = useState('');
    const [dragActive, setDragActive] = useState(false);

    const handleDrag = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(e.type === 'dragenter' || e.type === 'dragover');
    };

    const handleFile = (selectedFile) => {
        if (selectedFile?.type.startsWith('video/')) {
            setFile(selectedFile);
            setError('');
            if (!title) setTitle(selectedFile.name.replace(/\.[^/.]+$/, ""));
        } else {
            setError('Please select a valid video file');
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!file || !title) return;

        setUploading(true);
        const formData = new FormData();
        formData.append('video', file);
        formData.append('title', title);
        formData.append('description', description);

        try {
            const token = localStorage.getItem('token');
            await axios.post('/api/videos', formData, {
                headers: { 'Content-Type': 'multipart/form-data', Authorization: `Bearer ${token}` },
                onUploadProgress: (e) => setProgress(Math.round((e.loaded * 100) / e.total))
            });
            navigate('/dashboard');
        } catch (err) {
            setError(err.response?.data?.message || 'Upload failed');
            setUploading(false);
            setProgress(0);
        }
    };

    return (
        <div className="max-w-4xl mx-auto space-y-6">
            <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="space-y-2">
                <h1 className="text-4xl font-bold tracking-tight text-white">Upload Video</h1>
                <p className="text-textMuted text-lg">Analyze your footage with our AI engine.</p>
            </motion.div>

            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1 }} className="relative rounded-2xl border border-white/10 bg-surface/30 backdrop-blur-glass shadow-glass p-8">
                <AnimatePresence>
                    {error && (
                        <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="mb-6 rounded-xl bg-accent/10 p-4 text-sm text-accent border border-accent/30 flex items-center gap-3 shadow-glow-violet">
                            <AlertCircle className="h-5 w-5 flex-shrink-0" />
                            <span>{error}</span>
                            <button onClick={() => setError('')} className="ml-auto"><X className="h-4 w-4 hover:text-white transition-colors" /></button>
                        </motion.div>
                    )}
                </AnimatePresence>

                {!file ? (
                    <motion.div whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }} className={`relative flex flex-col items-center justify-center rounded-2xl border-2 border-dashed p-16 text-center transition-all cursor-pointer group ${dragActive ? 'border-primary bg-primary/10 shadow-glow-violet-lg' : 'border-white/20 hover:border-primary/60 hover:bg-white/5 hover:shadow-glow-violet'}`} onDragEnter={handleDrag} onDragLeave={handleDrag} onDragOver={handleDrag} onDrop={(e) => { handleDrag(e); e.dataTransfer.files?.[0] && handleFile(e.dataTransfer.files[0]); }} onClick={() => document.getElementById('file-upload').click()}>
                        <input id="file-upload" type="file" className="hidden" accept="video/*" onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])} />
                        <motion.div animate={{ scale: dragActive ? 1.1 : 1, rotate: dragActive ? 5 : 0 }} className={`p-6 rounded-2xl mb-6 transition-all ${dragActive ? 'bg-primary/20 shadow-glow-violet' : 'bg-surfaceHighlight/50 group-hover:bg-primary/10 group-hover:shadow-glow-violet'}`}>
                            <UploadCloud className={`h-16 w-16 transition-colors ${dragActive ? 'text-primary' : 'text-textMuted group-hover:text-primary'}`} />
                        </motion.div>
                        <h3 className="text-2xl font-semibold text-white mb-2">Drag video to upload</h3>
                        <p className="text-textMuted text-base mb-6">or click to browse files</p>
                        <p className="text-xs text-textMuted/60 uppercase tracking-wider">MP4, MOV, or AVI up to 1GB</p>
                        {dragActive && <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/10 via-transparent to-secondary/10 pointer-events-none" />}
                    </motion.div>
                ) : (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
                        <div className="relative flex items-center justify-between rounded-xl border border-white/10 bg-surfaceHighlight/40 backdrop-blur-sm p-5 shadow-glass">
                            <div className="flex items-center gap-4">
                                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/20 shadow-glow-violet"><FileVideo className="h-7 w-7 text-primary" /></div>
                                <div className="min-w-0 flex-1">
                                    <p className="font-semibold text-white truncate max-w-[300px] sm:max-w-md">{file.name}</p>
                                    <p className="text-sm text-textMuted mt-0.5">{(file.size / (1024 * 1024)).toFixed(2)} MB</p>
                                </div>
                            </div>
                            {!uploading && <button onClick={() => { setFile(null); setTitle(''); setDescription(''); }} className="rounded-full p-2.5 text-textMuted hover:bg-white/10 hover:text-white transition-all hover:shadow-glow-violet"><X className="h-5 w-5" /></button>}
                        </div>

                        {[{ label: 'Title *', value: title, onChange: setTitle, placeholder: 'Enter video title', rows: 1 }, { label: 'Description (Optional)', value: description, onChange: setDescription, placeholder: 'What is this video about?', rows: 4 }].map((field) => (
                            <div key={field.label}>
                                <label className="block text-sm font-medium text-textMuted mb-2 uppercase tracking-wide">{field.label}</label>
                                {field.rows > 1 ? (
                                    <textarea rows={field.rows} value={field.value} onChange={(e) => field.onChange(e.target.value)} className="block w-full rounded-xl border border-white/10 bg-surfaceHighlight/50 backdrop-blur-sm py-3 px-4 text-white placeholder:text-textMuted/50 focus:border-primary focus:ring-2 focus:ring-primary/30 focus:shadow-glow-violet sm:text-sm transition-all resize-none" placeholder={field.placeholder} disabled={uploading} />
                                ) : (
                                    <input type="text" required value={field.value} onChange={(e) => field.onChange(e.target.value)} className="block w-full rounded-xl border border-white/10 bg-surfaceHighlight/50 backdrop-blur-sm py-3 px-4 text-white placeholder:text-textMuted/50 focus:border-primary focus:ring-2 focus:ring-primary/30 focus:shadow-glow-violet sm:text-sm transition-all" placeholder={field.placeholder} disabled={uploading} />
                                )}
                            </div>
                        ))}

                        <AnimatePresence>
                            {uploading && (
                                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="space-y-3">
                                    <div className="flex justify-between text-sm">
                                        <span className={`font-medium ${progress === 100 ? 'text-green-400' : 'text-secondary'}`}>
                                            {progress === 100 ? <span className="flex items-center gap-2"><Loader2 className="h-4 w-4 animate-spin" /> Processing...</span> : 'Uploading...'}
                                        </span>
                                        <span className="text-white font-semibold">{progress}%</span>
                                    </div>
                                    <div className="h-2.5 w-full overflow-hidden rounded-full bg-surfaceHighlight/50 border border-white/5">
                                        <motion.div initial={{ width: 0 }} animate={{ width: `${progress}%` }} transition={{ duration: 0.3, ease: 'easeOut' }} className={`h-full transition-all ${progress === 100 ? 'bg-gradient-to-r from-green-500 to-green-400' : 'bg-gradient-to-r from-secondary to-primary shadow-glow-cyan'}`} />
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        <motion.button whileHover={{ scale: uploading ? 1 : 1.02 }} whileTap={{ scale: uploading ? 1 : 0.98 }} onClick={handleSubmit} disabled={uploading || !title} className="flex w-full items-center justify-center rounded-xl bg-gradient-to-r from-primary to-primary/80 py-3.5 text-base font-semibold text-white shadow-glow-violet hover:shadow-glow-violet-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none transition-all">
                            {uploading ? <><Loader2 className="mr-2 h-5 w-5 animate-spin" /> Please wait...</> : <><UploadCloud className="mr-2 h-5 w-5" /> Upload Video</>}
                        </motion.button>
                    </motion.div>
                )}
            </motion.div>
        </div>
    );
};

export default Upload;
