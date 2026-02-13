import { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthContext from '../context/AuthContext';
import { Lock, Mail, User, Loader2 } from 'lucide-react';

const Register = () => {
    const [formData, setFormData] = useState({ username: '', email: '', password: '' });
    const [error, setError] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const { register } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setIsSubmitting(true);

        const res = await register(formData.username, formData.email, formData.password);

        if (res.success) {
            navigate('/dashboard');
        } else {
            setError(res.error);
        }
        setIsSubmitting(false);
    };

    return (
        <div className="flex min-h-[80vh] items-center justify-center">
            <div className="w-full max-w-md space-y-8 rounded-2xl border border-white/10 bg-surface/50 p-8 shadow-2xl backdrop-blur-xl">
                <div className="text-center">
                    <h2 className="text-3xl font-bold tracking-tight text-white">Create Account</h2>
                    <p className="mt-2 text-sm text-textMuted">Join the AI video revolution today</p>
                </div>

                {error && (
                    <div className="rounded-md bg-accent/10 p-3 text-sm text-accent border border-accent/20">
                        {error}
                    </div>
                )}

                <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-textMuted">Username</label>
                            <div className="relative mt-1">
                                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                                    <User className="h-5 w-5 text-textMuted" />
                                </div>
                                <input
                                    type="text"
                                    required
                                    className="block w-full rounded-lg border border-white/10 bg-surfaceHighlight/50 py-2.5 pl-10 text-white placeholder:text-textMuted focus:border-primary focus:ring-1 focus:ring-primary sm:text-sm transition-all"
                                    placeholder="johndoe"
                                    value={formData.username}
                                    onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-textMuted">Email address</label>
                            <div className="relative mt-1">
                                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                                    <Mail className="h-5 w-5 text-textMuted" />
                                </div>
                                <input
                                    type="email"
                                    required
                                    className="block w-full rounded-lg border border-white/10 bg-surfaceHighlight/50 py-2.5 pl-10 text-white placeholder:text-textMuted focus:border-primary focus:ring-1 focus:ring-primary sm:text-sm transition-all"
                                    placeholder="name@company.com"
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-textMuted">Password</label>
                            <div className="relative mt-1">
                                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                                    <Lock className="h-5 w-5 text-textMuted" />
                                </div>
                                <input
                                    type="password"
                                    required
                                    className="block w-full rounded-lg border border-white/10 bg-surfaceHighlight/50 py-2.5 pl-10 text-white placeholder:text-textMuted focus:border-primary focus:ring-1 focus:ring-primary sm:text-sm transition-all"
                                    placeholder="••••••••"
                                    value={formData.password}
                                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                />
                            </div>
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="flex w-full justify-center rounded-lg bg-primary py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-primary/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                    >
                        {isSubmitting ? (
                            <Loader2 className="h-5 w-5 animate-spin" />
                        ) : (
                            'Create account'
                        )}
                    </button>
                </form>

                <p className="text-center text-sm text-textMuted">
                    Already have an account?{' '}
                    <Link to="/login" className="font-medium text-primary hover:text-primary/80">
                        Sign in
                    </Link>
                </p>
            </div>
        </div>
    );
};

export default Register;
