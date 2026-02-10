'use client';

import { useState } from 'react';
import { generateSlugAction, generateUniqueSlugAction } from './actions';

export default function SlugTestPage() {
    const [randomSlug, setRandomSlug] = useState<string | null>(null);
    const [uniqueSlug, setUniqueSlug] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleGenerateRandom = async () => {
        setLoading(true);
        setError(null);
        try {
            const res = await generateSlugAction(12);
            if (res.success && res.slug) {
                setRandomSlug(res.slug);
            } else {
                setError(res.error || 'Unknown error');
            }
        } catch (e) {
            setError(String(e));
        } finally {
            setLoading(false);
        }
    };

    const handleGenerateUnique = async () => {
        setLoading(true);
        setError(null);
        try {
            // Testing with 'company' model and 'invoiceNumber' field as it exists in schema
            // In a real scenario, use actual target models/fields
            const res = await generateUniqueSlugAction('company', 'invoiceNumber', 14);
            if (res.success && res.slug) {
                setUniqueSlug(res.slug);
            } else {
                setError(res.error || 'Unknown error');
            }
        } catch (e) {
            setError(String(e));
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="p-8 max-w-2xl mx-auto font-sans">
            <h1 className="text-2xl font-bold mb-6">Slug Generation Test</h1>

            {error && (
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
                    Error: {error}
                </div>
            )}

            <div className="bg-white shadow rounded-lg p-6 mb-6 border">
                <h2 className="text-xl font-semibold mb-4">Random Slug</h2>
                <p className="text-gray-600 mb-4">Generates a cryptographically strong, URL-safe random string.</p>

                <div className="flex items-center gap-4">
                    <button
                        onClick={handleGenerateRandom}
                        disabled={loading}
                        className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded disabled:opacity-50"
                    >
                        {loading ? 'Generating...' : 'Generate (Length 12)'}
                    </button>

                    {randomSlug && (
                        <code className="bg-gray-100 p-2 rounded text-lg font-mono">{randomSlug}</code>
                    )}
                </div>
            </div>

            <div className="bg-white shadow rounded-lg p-6 border">
                <h2 className="text-xl font-semibold mb-4">Database Unique Slug</h2>
                <p className="text-gray-600 mb-4">
                    Generates a slug and verifies uniqueness against <strong>Company.invoiceNumber</strong> (simulated target).
                </p>

                <div className="flex items-center gap-4">
                    <button
                        onClick={handleGenerateUnique}
                        disabled={loading}
                        className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded disabled:opacity-50"
                    >
                        {loading ? 'Checking DB...' : 'Generate Unique'}
                    </button>

                    {uniqueSlug && (
                        <code className="bg-gray-100 p-2 rounded text-lg font-mono">{uniqueSlug}</code>
                    )}
                </div>
            </div>
        </div>
    );
}
