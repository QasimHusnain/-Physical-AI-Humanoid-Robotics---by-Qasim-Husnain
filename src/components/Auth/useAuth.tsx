import { useState, useEffect } from 'react';

export interface UserProfile {
    name: string;
    email: string;
    password: string;
    level: string;
    programmingExp?: string;
    roboticsBackground?: string;
    primaryInterest?: string;
}

export function useAuth() {
    const [user, setUser] = useState<UserProfile | null>(null);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
        const session = localStorage.getItem('activeSession');
        if (session) {
            setUser(JSON.parse(session));
        }
    }, []);

    const logout = () => {
        localStorage.removeItem('activeSession');
        setUser(null);
        // Reload to show auth modal if on protected route
        window.location.reload();
    };

    return { user, logout, mounted };
}
