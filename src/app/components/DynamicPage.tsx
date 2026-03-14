import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { ComponentRegistry } from '../registry/ComponentRegistry';

interface SectionData {
    _id: string;
    type: string;
    content: any;
    sortOrder: number;
}

interface PageData {
    _id: string;
    title: string;
    slug: string;
}

export const DynamicPage: React.FC = () => {
    const { slug } = useParams<{ slug?: string }>();
    const [page, setPage] = useState<PageData | null>(null);
    const [sections, setSections] = useState<SectionData[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);
                const apiUrl = import.meta.env.VITE_ADMIN_API_URL || 'http://localhost:4000';
                const currentSlug = slug || 'home';

                // 1. Fetch all pages to find the matching slug
                const pRes = await fetch(`${apiUrl}/api/pages`);
                const pages = await pRes.json();
                
                const foundPage = pages.find((p: any) => p.slug === currentSlug);
                
                if (!foundPage) {
                    setError('Page not found');
                    setLoading(false);
                    return;
                }

                setPage(foundPage);

                // 2. Fetch sections for this page
                const sRes = await fetch(`${apiUrl}/api/pages/${foundPage._id}/sections`);
                const secs = await sRes.json();
                
                setSections(secs.sort((a: any, b: any) => (a.sortOrder || 0) - (b.sortOrder || 0)));
                
            } catch (err) {
                setError('Failed to connect to server');
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [slug]);

    if (loading) return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#0B0B0D]">
        <div className="w-12 h-12 border-4 border-[#C6A75E] border-t-transparent rounded-full animate-spin mb-4" />
        <div className="text-[#C6A75E] font-bold tracking-widest text-sm">LOADING LUXURY EXPERIENCE...</div>
      </div>
    );

    if (error) return (
      <div className="min-h-screen flex items-center justify-center bg-black text-red-500 font-bold">
        {error.toUpperCase()}
      </div>
    );

    if (!page) return null;

    return (
        <div className="dynamic-page-container">
            {sections.map(sec => {
                const Component = ComponentRegistry[sec.type];
                if (!Component) {
                    console.warn(`Registry missing component: ${sec.type}`);
                    return (
                        <div key={sec._id} className="p-10 text-white opacity-20 border border-dashed border-gray-800 text-center">
                            Missing Component: {sec.type}
                        </div>
                    );
                }
                return <Component key={sec._id} {...sec.content} />;
            })}
        </div>
    );
};
