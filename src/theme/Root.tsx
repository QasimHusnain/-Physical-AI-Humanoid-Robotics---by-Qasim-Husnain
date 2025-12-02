import React from 'react';
import AutoProgressTracker from '@site/src/components/AutoProgressTracker';

// The Root component wraps the entire app and runs on every page
export default function Root({ children }) {
    return (
        <>
            <AutoProgressTracker />
            {children}
        </>
    );
}
