import React, { useState } from 'react';
import UserDropdown from '../UserDropdown';
import styles from './AuthButton.module.css';

interface UserProfile {
    name: string;
    email: string;
    level: string;
    programmingExp?: string;
    roboticsBackground?: string;
    primaryInterest?: string;
}

interface AuthButtonProps {
    onSignInClick: () => void;
}

export default function AuthButton({ onSignInClick }: AuthButtonProps) {
    const [user, setUser] = useState<UserProfile | null>(null);
    const [mounted, setMounted] = useState(false);

    React.useEffect(() => {
        setMounted(true);
        const session = localStorage.getItem('activeSession');
        if (session) {
            setUser(JSON.parse(session));
        }

        // Listen for storage changes (sign in/out from other tabs)
        const handleStorageChange = () => {
            const session = localStorage.getItem('activeSession');
            setUser(session ? JSON.parse(session) : null);
        };

        window.addEventListener('storage', handleStorageChange);
        // Custom event for same-tab updates
        window.addEventListener('authStateChanged', handleStorageChange);

        return () => {
            window.removeEventListener('storage', handleStorageChange);
            window.removeEventListener('authStateChanged', handleStorageChange);
        };
    }, []);

    const handleLogout = () => {
        localStorage.removeItem('activeSession');
        setUser(null);
        // Dispatch custom event for same-tab updates
        window.dispatchEvent(new Event('authStateChanged'));
    };

    if (!mounted) return null;

    if (user) {
        return <UserDropdown user={user} onLogout={handleLogout} />;
    }

    return (
        <button className={styles.signInButton} onClick={onSignInClick}>
            <span className={styles.signInIcon}>👤</span>
            <span className={styles.signInText}>Sign In</span>
        </button>
    );
}
