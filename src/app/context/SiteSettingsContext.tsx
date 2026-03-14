import React, { createContext, useContext, useState, useEffect } from 'react';

interface SiteSettings {
    siteName: string;
    logo?: string;
    primaryColor: string;
    secondaryColor: string;
    fontHeading: string;
    fontBody: string;
    contactEmail?: string;
    phone?: string;
    socialLinks?: Record<string, string>;
}

interface SiteSettingsContextType {
    settings: SiteSettings | null;
    loading: boolean;
    error: string | null;
}

const SiteSettingsContext = createContext<SiteSettingsContextType | undefined>(undefined);

export const SiteSettingsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [settings, setSettings] = useState<SiteSettings | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchSettings = async () => {
            try {
                const apiUrl = import.meta.env.VITE_ADMIN_API_URL || 'http://localhost:4000';
                const response = await fetch(`${apiUrl}/api/settings`);
                const result = await response.json();

                if (result.success) {
                    setSettings(result.data);
                    // Apply basic theme colors to CSS variables
                    if (result.data.primaryColor) {
                        document.documentElement.style.setProperty('--primary-color', result.data.primaryColor);
                    }
                    if (result.data.secondaryColor) {
                        document.documentElement.style.setProperty('--secondary-color', result.data.secondaryColor);
                    }
                } else {
                    setError(result.error);
                }
            } catch (err) {
                setError(err instanceof Error ? err.message : 'Failed to fetch settings');
            } finally {
                setLoading(false);
            }
        };

        fetchSettings();
    }, []);

    return (
        <SiteSettingsContext.Provider value={{ settings, loading, error }}>
            {children}
        </SiteSettingsContext.Provider>
    );
};

export const useSiteSettings = () => {
    const context = useContext(SiteSettingsContext);
    if (context === undefined) {
        throw new Error('useSiteSettings must be used within a SiteSettingsProvider');
    }
    return context;
};
