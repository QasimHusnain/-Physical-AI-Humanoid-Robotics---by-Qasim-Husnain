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
        `;
        document.head.appendChild(style);

        // Auto-close translate dropdown after selection
        const setupAutoClose = () => {
            // Monitor for language selection changes
            const checkForLanguageChange = setInterval(() => {
                const langSelect = document.querySelector('.goog-te-combo') as HTMLSelectElement;
                if (langSelect) {
                    langSelect.addEventListener('change', () => {
                        // Close the dropdown after a brief delay
                        setTimeout(() => {
                            const container = document.querySelector('.goog-te-gadget-simple') as HTMLElement;
                            if (container && container.classList.contains('goog-te-menu-value')) {
                                container.blur();
                            }
                        }, 200);
                    });
                    clearInterval(checkForLanguageChange);
                }
            }, 100);

            // Clean up interval after 5 seconds
            setTimeout(() => clearInterval(checkForLanguageChange), 5000);
        };

        // Setup auto-close after script loads
        setTimeout(setupAutoClose, 1000);

        return () => {
            // Cleanup
            if (script.parentNode) {
                script.parentNode.removeChild(script);
            }
            if (style.parentNode) {
                style.parentNode.removeChild(style);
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
