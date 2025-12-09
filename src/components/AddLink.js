'use client';

import { useState } from 'react';

export default function AddLink({ onAdd }) {
    const [url, setUrl] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!url) return;

        setLoading(true);
        try {
            const res = await fetch(`/api/preview?url=${encodeURIComponent(url)}`);
            const data = await res.json();
            if (data.error) throw new Error(data.error);

            onAdd({ ...data, id: Date.now(), type: 'link' });
            setUrl('');
        } catch (error) {
            console.error(error);
            alert('링크 정보를 가져오는데 실패했습니다.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} style={{
            display: 'flex',
            gap: 'var(--spacing-sm)',
            marginBottom: 'var(--spacing-xl)',
            width: '100%',
            maxWidth: '600px'
        }}>
            <input
                type="url"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="저장할 링크를 입력하세요..."
                required
                style={{
                    flex: 1,
                    padding: 'var(--spacing-md)',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid var(--border-color)',
                    backgroundColor: 'var(--bg-secondary)',
                    color: 'var(--text-primary)',
                    outline: 'none',
                    fontSize: '1rem'
                }}
            />
            <button
                type="submit"
                className="btn btn-primary"
                disabled={loading}
                style={{ opacity: loading ? 0.7 : 1 }}
            >
                {loading ? '저장 중...' : '저장'}
            </button>
        </form>
    );
}
