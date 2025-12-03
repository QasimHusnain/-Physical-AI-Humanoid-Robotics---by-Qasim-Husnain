import React, { useState, useRef, useEffect } from 'react';
import styles from './UserDropdown.module.css';

interface UserProfile {
    name: string;
    email: string;
    level: string;
    programmingExp?: string;
    roboticsBackground?: string;
    primaryInterest?: string;
}

interface UserDropdownProps {
    user: UserProfile;
    onLogout: () => void;
}

export default function UserDropdown({ user, onLogout }: UserDropdownProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
                setShowConfirm(false);
            }
        };

        const handleEscape = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                setIsOpen(false);
                setShowConfirm(false);
            }
        };

        if (isOpen) {
            document.addEventListener('mousedown', handleClickOutside);
            document.addEventListener('keydown', handleEscape);
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            document.removeEventListener('keydown', handleEscape);
        };
    }, [isOpen]);

    const handleLogoutClick = () => {
        setShowConfirm(true);
    };

    const confirmLogout = () => {
        onLogout();
        setIsOpen(false);
        setShowConfirm(false);
    };

    const cancelLogout = () => {
        setShowConfirm(false);
    };

    // Get initials for avatar
    const getInitials = (name: string) => {
        return name
            .split(' ')
            .map(n => n[0])
            .join('')
            .toUpperCase()
            .slice(0, 2);
    };

    // Get level badge color
    const getLevelColor = (level: string) => {
        switch (level.toLowerCase()) {
            case 'beginner':
                return '#10b981';
            case 'intermediate':
                return '#f59e0b';
            case 'advanced':
                return '#8b5cf6';
            default:
                return '#6b7280';
        }
    };

    return (
        <div className={styles.container} ref={dropdownRef}>
            <button
                className={styles.trigger}
                onClick={() => setIsOpen(!isOpen)}
                aria-expanded={isOpen}
                aria-haspopup="true"
            >
                <div className={styles.avatar}>
                    {getInitials(user.name)}
                </div>
                <span className={styles.userName}>{user.name}</span>
                <svg
                    className={`${styles.chevron} ${isOpen ? styles.chevronOpen : ''}`}
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="currentColor"
                >
                    <path d="M4.427 6.427l3.396 3.396a.25.25 0 00.354 0l3.396-3.396A.25.25 0 0011.396 6H4.604a.25.25 0 00-.177.427z" />
                </svg>
            </button>

            {isOpen && (
                <div className={styles.dropdown}>
                    {!showConfirm ? (
                        <>
                            <div className={styles.userInfo}>
                                <div className={styles.avatarLarge}>
                                    {getInitials(user.name)}
                                </div>
                                <div className={styles.userDetails}>
                                    <div className={styles.name}>{user.name}</div>
                                    <div className={styles.email}>{user.email}</div>
                                </div>
                            </div>

                            <div className={styles.divider}></div>

                            <div className={styles.levelBadge}>
                                <span
                                    className={styles.levelDot}
                                    style={{ backgroundColor: getLevelColor(user.level) }}
                                ></span>
                                <span className={styles.levelText}>
                                    {user.level} Level
                                </span>
                            </div>

                            {user.primaryInterest && (
                                <div className={styles.interest}>
                                    <span className={styles.interestIcon}>🎯</span>
                                    <span className={styles.interestText}>{user.primaryInterest}</span>
                                </div>
                            )}

                            <div className={styles.divider}></div>

                            <button className={styles.logoutButton} onClick={handleLogoutClick}>
                                <span className={styles.logoutIcon}>🚪</span>
                                <span>Logout</span>
                            </button>
                        </>
                    ) : (
                        <div className={styles.confirmBox}>
                            <div className={styles.confirmTitle}>Confirm Logout</div>
                            <div className={styles.confirmText}>
                                Are you sure you want to sign out?
                            </div>
                            <div className={styles.confirmActions}>
                                <button className={styles.cancelButton} onClick={cancelLogout}>
                                    Cancel
                                </button>
                                <button className={styles.confirmButton} onClick={confirmLogout}>
                                    Logout
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
