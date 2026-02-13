import { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthContext from '../context/AuthContext';
import { LogOut, User, Video, PlusCircle, Shield } from 'lucide-react';

const Header = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container flex h-16 items-center justify-between px-4">
                <Link to={user ? "/dashboard" : "/"} className="flex items-center gap-2 text-xl font-bold tracking-tight text-white hover:text-primary transition-colors">
                    <div className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-secondary shadow-glow-violet">
                        <Video className="h-5 w-5 text-white" />
                    </div>
                    <span className="font-display bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                        AI Video Analytics
                    </span>
                </Link>

                {user ? (
                    <div className="flex items-center gap-6">
                        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-muted-foreground">
                            <Link to="/dashboard" className="text-text hover:text-primary transition-colors">
                                Dashboard
                            </Link>
                            <Link to="/upload" className="text-text hover:text-primary transition-colors flex items-center gap-1">
                                <PlusCircle className="h-4 w-4" />
                                Upload
                            </Link>

                            {user.role === 'admin' && (
                                <Link to="/admin" className="text-text hover:text-primary transition-colors flex items-center gap-1">
                                    <Shield className="h-4 w-4" />
                                    Admin
                                </Link>
                            )}
                        </nav>
                        <div className="flex items-center gap-4">
                            <span className="text-sm font-medium text-text hidden sm:block">
                                {user.username}
                            </span>
                            <button
                                onClick={handleLogout}
                                className="inline-flex h-9 items-center justify-center rounded-md bg-surfaceHighlight px-4 py-2 text-sm font-medium text-text shadow transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50"
                            >
                                <LogOut className="h-4 w-4 mr-2" />
                                Logout
                            </button>
                        </div>
                    </div>
                ) : (
                    <nav className="flex items-center gap-4">
                        <Link to="/login" className="text-sm font-medium text-text hover:text-primary">
                            Login
                        </Link>
                        <Link
                            to="/register"
                            className="inline-flex h-9 items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-white shadow transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50"
                        >
                            Sign up
                        </Link>
                    </nav>
                )}
            </div>
        </header>
    );
};

export default Header;
