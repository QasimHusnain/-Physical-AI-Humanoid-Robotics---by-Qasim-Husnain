import React, { useEffect } from 'react';
import styles from './translate.module.css';

declare global {
    interface Window {
        google: any;
        googleTranslateElementInit: () => void;
    }
}

export default function GoogleTranslate(): JSX.Element {
    useEffect(() => {
        // Define the callback function
        window.googleTranslateElementInit = () => {
            new window.google.translate.TranslateElement(
                {
                    pageLanguage: 'en',
                    includedLanguages: 'en,ur,es,fr,de,zh-CN,ar,hi',
                    layout: window.google.translate.TranslateElement.InlineLayout.SIMPLE,
                    autoDisplay: false,
                },
                'google_translate_element'
            );
        };

        // Load the Google Translate script
        const script = document.createElement('script');
        script.src = '//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
        script.async = true;
        document.body.appendChild(script);

        // Add global style to hide the top banner frame
        const style = document.createElement('style');
        style.innerHTML = `
            .goog-te-banner-frame { display: none !important; }
            body { top: 0px !important; }
            .goog-te-gadget-simple { cursor: pointer !important; }
        `;
        document.head.appendChild(style);

        // Robust Auto-close Logic
        const setupAutoClose = () => {
            let idleTimer: NodeJS.Timeout | null = null;

            // Function to close the dropdown
            const closeDropdown = () => {
                const gadget = document.querySelector('.goog-te-gadget-simple') as HTMLElement;
                const iframe = document.querySelector('.goog-te-menu-frame') as HTMLElement;

                // If the menu iframe exists and is visible (or just exists, as Google toggles visibility)
                if (iframe && getComputedStyle(iframe).display !== 'none') {
                    // Try clicking the gadget to toggle it closed
                    if (gadget) gadget.click();

                    // Fallback: Click the body to close any open popups
                    document.body.click();
                }
            };

            // Reset timer on any interaction
            const resetTimer = () => {
                if (idleTimer) clearTimeout(idleTimer);

                // Only start timer if the menu is actually open
                const iframe = document.querySelector('.goog-te-menu-frame');
                const isMenuOpen = iframe && getComputedStyle(iframe).display !== 'none';

                if (isMenuOpen) {
                    idleTimer = setTimeout(() => {
                        closeDropdown();
                    }, 20000); // 20 seconds
                }
            };

            // Monitor interactions to reset timer
            document.addEventListener('mousemove', resetTimer);
            document.addEventListener('keydown', resetTimer);
            document.addEventListener('click', resetTimer);
            document.addEventListener('touchstart', resetTimer);

            // Also poll to check if menu opened (in case click didn't catch it immediately or it animated in)
            const pollInterval = setInterval(() => {
                const iframe = document.querySelector('.goog-te-menu-frame');
                const isMenuOpen = iframe && getComputedStyle(iframe).display !== 'none';

                if (isMenuOpen && !idleTimer) {
                    resetTimer();
                } else if (!isMenuOpen && idleTimer) {
                    clearTimeout(idleTimer);
                    idleTimer = null;
                }
            }, 1000);

            // Auto-close immediately on language selection
            // We need to attach this to the iframe content if possible, or watch for changes
            // Since we can't easily access iframe content due to cross-origin (sometimes), 
            // we watch the combo box which usually updates.
            const checkForCombo = setInterval(() => {
                const langSelect = document.querySelector('.goog-te-combo') as HTMLSelectElement;
                if (langSelect) {
                    langSelect.addEventListener('change', () => {
                        setTimeout(closeDropdown, 200);
                    });
                    clearInterval(checkForCombo);
                }
            }, 500);

            return () => {
                document.removeEventListener('mousemove', resetTimer);
                document.removeEventListener('keydown', resetTimer);
                document.removeEventListener('click', resetTimer);
                document.removeEventListener('touchstart', resetTimer);
                clearInterval(pollInterval);
                if (idleTimer) clearTimeout(idleTimer);
            };
        };

        // Initialize auto-close after a delay to ensure script loaded
        const cleanupAutoClose = setTimeout(() => {
            const cleanup = setupAutoClose();
            // Store cleanup for effect return
            (window as any)._translateCleanup = cleanup;
        }, 2000);

        return () => {
            // Cleanup
            if (script.parentNode) {
                script.parentNode.removeChild(script);
            }
            if (style.parentNode) {
                style.parentNode.removeChild(style);
            }
            clearTimeout(cleanupAutoClose);
            if ((window as any)._translateCleanup) {
                (window as any)._translateCleanup();
            }
        };
    }, []);

    return (
        <div className={styles.container}>
            <div className={styles.wrapper}>
                <div className={styles.label}>
                    <span className={styles.icon}>🌐</span>
                    <span>Translate</span>
                </div>
                <div id="google_translate_element" />
            </div>
        </div>
    );
}
