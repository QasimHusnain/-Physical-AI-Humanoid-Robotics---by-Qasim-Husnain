import React from 'react';
import { useLocation } from '@docusaurus/router';
import AutoProgressTracker from '@site/src/components/AutoProgressTracker';
import GoogleTranslate from '@site/src/components/GoogleTranslate';
import AuthWrapper from '@site/src/components/Auth';
import PersonalizeButton from '@site/src/components/PersonalizeButton';
import AuthStatus from '@site/src/components/AuthStatus';

// The Root component wraps the entire app and runs on every page
export default function Root({ children }) {
    const location = useLocation();

    // Define public routes that don't require authentication
    const publicRoutes = ['/', '/blog'];
    const isPublicRoute = publicRoutes.some(route => location.pathname === route);

    return (
        <AuthWrapper requireAuth={!isPublicRoute}>
            <AuthStatus />
            <GoogleTranslate />
            <AutoProgressTracker />
            <PersonalizeButton />
            {children}
        </AuthWrapper>
    );
}
