import React from 'react';
import { useAuth } from '../Auth/useAuth';
import styles from './AuthStatus.module.css';

export default function AuthStatus() {
    const { user, logout, mounted } = useAuth();
    
    if (!mounted || !user) return null;
    
    return (
        <div className={styles.authStatus}>
            <span className={styles.welcomeText}>Welcome, {user.name}!</span>
            <button className={styles.logoutButton} onClick={logout}>
                Logout
            </button>
        </div>
    );
}
