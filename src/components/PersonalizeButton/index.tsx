import React, { useState, useEffect } from 'react';
import styles from './personalize.module.css';

interface UserProfile {
    name: string;
    email: string;
    programmingExp?: string;
    roboticsBackground?: string;
    primaryInterest?: string;
}

interface PersonalizedContent {
    level: string;
    tips: string[];
    warnings?: string[];
    resources?: string[];
}

export default function PersonalizeButton(): JSX.Element {
    const [isOpen, setIsOpen] = useState(false);
    const [user, setUser] = useState<UserProfile | null>(null);
    const [content, setContent] = useState<PersonalizedContent | null>(null);

    useEffect(() => {
        const session = localStorage.getItem('activeSession');
        if (session) {
            const userData = JSON.parse(session);
            setUser(userData);
            generatePersonalizedContent(userData);
        }
    }, []);

    const generatePersonalizedContent = (userData: UserProfile) => {
        const programmingExp = userData.programmingExp || 'Beginner';
        const roboticsBackground = userData.roboticsBackground || 'None';
        const primaryInterest = userData.primaryInterest || 'Both';

        let level = 'Beginner';
        const tips: string[] = [];
        const warnings: string[] = [];
        const resources: string[] = [];

        // Determine user level
        if (programmingExp === 'Advanced' && roboticsBackground !== 'None') {
            level = 'Advanced';
        } else if (programmingExp === 'Intermediate' || roboticsBackground === 'Hobby' || roboticsBackground === 'Student') {
            level = 'Intermediate';
        }

        // Generate tips based on programming experience
        if (programmingExp === 'None' || programmingExp === 'Beginner') {
            tips.push('💡 New to programming? Take your time with code examples. Try typing them out instead of copy-pasting to build muscle memory.');
            tips.push('📚 Consider reviewing Python basics before diving into ROS 2 concepts.');
            resources.push('Python for Beginners: python.org/about/gettingstarted');
        } else if (programmingExp === 'Advanced') {
            tips.push('🚀 With your programming background, you can move quickly through syntax. Focus on robotics-specific concepts like coordinate frames and sensor fusion.');
            tips.push('⚡ Challenge yourself with the advanced exercises at the end of each chapter.');
        }

        // Generate tips based on robotics background
        if (roboticsBackground === 'None') {
            tips.push('🤖 New to robotics? Don\'t worry! This course starts from the fundamentals. Pay special attention to the "Introduction to Physical AI" sections.');
            warnings.push('⚠️ Robotics involves hardware concepts. If something seems abstract, try visualizing it with the simulation exercises.');
        } else if (roboticsBackground === 'Professional') {
            tips.push('🏆 Your robotics experience is valuable! You might find some concepts familiar. Use this course to formalize your knowledge and learn modern AI integration techniques.');
        }

        // Generate tips based on primary interest
        if (primaryInterest === 'AI') {
            tips.push('🧠 AI-focused learner? Pay extra attention to chapters on Vision-Language-Action models and LLM-powered cognitive planning.');
            resources.push('Explore: OpenAI Robotics Research');
        } else if (primaryInterest === 'Robotics') {
            tips.push('⚙️ Hardware enthusiast? Make sure to complete all the simulation labs to bridge the gap between theory and practice.');
            resources.push('Recommended: ROS 2 Documentation - docs.ros.org');
        } else {
            tips.push('🎯 Interested in both AI and Robotics? You\'re in the perfect place! This course bridges both worlds through Physical AI.');
        }

        // General tips
        tips.push('✅ Track your progress using the progress tracker at the bottom of the homepage.');
        tips.push('💬 Use the AI chatbot if you get stuck - it can answer questions based on the book content.');

        setContent({ level, tips, warnings, resources });
    };

    if (!user) {
        return null; // Don't show button if user is not logged in
    }

    return (
        <div className={styles.container}>
            <button
                className={styles.toggleButton}
                onClick={() => setIsOpen(!isOpen)}
                aria-expanded={isOpen}
            >
                <span className={styles.icon}>🤖</span>
                <span>Personalize</span>
            </button>

            {isOpen && content && (
                <div className={styles.contentBox}>
                    <div className={styles.header}>
                        <span className={styles.badge}>{content.level} Level</span>
                        <span className={styles.userName}>Hi, {user.name}! 👋</span>
                    </div>

                    {content.tips.length > 0 && (
                        <div className={styles.section}>
                            <h4 className={styles.sectionTitle}>📌 Personalized Tips</h4>
                            <ul className={styles.list}>
                                {content.tips.map((tip, index) => (
                                    <li key={index}>{tip}</li>
                                ))}
                            </ul>
                        </div>
                    )}

                    {content.warnings && content.warnings.length > 0 && (
                        <div className={styles.section}>
                            <h4 className={styles.sectionTitle}>⚠️ Heads Up</h4>
                            <ul className={styles.list}>
                                {content.warnings.map((warning, index) => (
                                    <li key={index}>{warning}</li>
                                ))}
                            </ul>
                        </div>
                    )}

                    {content.resources && content.resources.length > 0 && (
                        <div className={styles.section}>
                            <h4 className={styles.sectionTitle}>🔗 Recommended Resources</h4>
                            <ul className={styles.list}>
                                {content.resources.map((resource, index) => (
                                    <li key={index}>{resource}</li>
                                ))}
                            </ul>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
