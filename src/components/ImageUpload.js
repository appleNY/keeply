import { useState, useRef } from 'react';

export default function ImageUpload({ onAdd }) {
    const [isDragging, setIsDragging] = useState(false);
    const [isProcessing, setIsProcessing] = useState(false);
    const fileInputRef = useRef(null);

    const compressImage = (file, maxWidth = 1200, quality = 0.7) => {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.readAsDataURL(file);
            reader.onload = (event) => {
                const img = new Image();
                img.src = event.target.result;
                img.onload = () => {
                    const canvas = document.createElement('canvas');
                    let width = img.width;
                    let height = img.height;

                    // Calculate new dimensions preserving aspect ratio
                    if (width > height) {
                        if (width > maxWidth) {
                            height *= maxWidth / width;
                            width = maxWidth;
                        }
                    } else {
                        if (height > maxWidth) {
                            width *= maxWidth / height;
                            height = maxWidth;
                        }
                    }

                    canvas.width = width;
                    canvas.height = height;
                    const ctx = canvas.getContext('2d');
                    ctx.drawImage(img, 0, 0, width, height);

                    const dataUrl = canvas.toDataURL('image/jpeg', quality);
                    resolve(dataUrl);
                };
                img.onerror = (err) => reject(err);
            };
            reader.onerror = (err) => reject(err);
        });
    };

    const handleFile = async (file) => {
        if (!file || !file.type.startsWith('image/')) return;

        if (file.size > 10 * 1024 * 1024) {
            alert('이미지 크기는 10MB 이하여야 합니다.');
            return;
        }

        setIsProcessing(true);

        try {
            console.log("Processing image...");

            // Just compress for storage
            const storageUrl = await compressImage(file, 1000, 0.6);

            // Title = Current Date (YYYY-MM-DD)
            const today = new Date();
            const year = today.getFullYear();
            const month = String(today.getMonth() + 1).padStart(2, '0');
            const day = String(today.getDate()).padStart(2, '0');
            const dateTitle = `${year}-${month}-${day}`;

            onAdd({
                id: Date.now(),
                type: 'image',
                title: dateTitle,
                image: storageUrl,
                url: '#'
            });

            setIsProcessing(false);

        } catch (error) {
            console.error("Error in handleFile:", error);
            setIsProcessing(false);
            alert('이미지 업로드 실패: ' + error.message);
        }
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
            onClick={() => !isProcessing && fileInputRef.current?.click()}
            style={{
                border: `2px dashed ${isDragging ? 'var(--accent-primary)' : 'var(--border-color)'}`,
                borderRadius: 'var(--radius-md)',
                padding: 'var(--spacing-lg)',
                textAlign: 'center',
                cursor: isProcessing ? 'wait' : 'pointer',
                backgroundColor: isDragging ? 'rgba(139, 92, 246, 0.1)' : 'var(--bg-secondary)',
                transition: 'all var(--transition-fast)',
                color: 'var(--text-secondary)',
                opacity: isProcessing ? 0.7 : 1
            }}
        >
            <input
                type="file"
                ref={fileInputRef}
                onChange={(e) => handleFile(e.target.files[0])}
                accept="image/*"
                style={{ display: 'none' }}
                disabled={isProcessing}
            />
            <p style={{ pointerEvents: 'none' }}>
                {isProcessing ? '저장 중...' : (isDragging ? '여기에 놓으세요!' : '이미지를 클릭하거나 드래그하여 업로드')}
            </p>
        </div>
    );
}
