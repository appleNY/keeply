'use client';

import { useState, useRef } from 'react';

export default function ImageUpload({ onAdd }) {
    const [isDragging, setIsDragging] = useState(false);
    const fileInputRef = useRef(null);

    const handleFile = (file) => {
        if (!file || !file.type.startsWith('image/')) return;

        // 1MB limit (1024 * 1024 bytes)
        if (file.size > 1024 * 1024) {
            alert('이미지 크기는 1MB 이하여야 합니다.');
            return;
        }

        const reader = new FileReader();
        reader.onload = (e) => {
            onAdd({
                id: Date.now(),
                type: 'image',
                title: file.name,
                image: e.target.result,
                url: '#' // No URL for local images
            });
        };
        reader.readAsDataURL(file);
    };

    const onDragOver = (e) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const onDragLeave = () => {
        setIsDragging(false);
    };

    const onDrop = (e) => {
        e.preventDefault();
        setIsDragging(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            handleFile(e.dataTransfer.files[0]);
        }
    };

    return (
        <div
            onDragOver={onDragOver}
            onDragLeave={onDragLeave}
            onDrop={onDrop}
            onClick={() => fileInputRef.current?.click()}
            style={{
                border: `2px dashed ${isDragging ? 'var(--accent-primary)' : 'var(--border-color)'}`,
                borderRadius: 'var(--radius-md)',
                padding: 'var(--spacing-lg)',
                textAlign: 'center',
                cursor: 'pointer',
                backgroundColor: isDragging ? 'rgba(139, 92, 246, 0.1)' : 'var(--bg-secondary)',
                transition: 'all var(--transition-fast)',
                color: 'var(--text-secondary)'
            }}
        >
            <input
                type="file"
                ref={fileInputRef}
                onChange={(e) => handleFile(e.target.files[0])}
                accept="image/*"
                style={{ display: 'none' }}
            />
            <p style={{ pointerEvents: 'none' }}>
                {isDragging ? '여기에 놓으세요!' : '이미지를 클릭하거나 드래그하여 업로드'}
            </p>
        </div>
    );
}
