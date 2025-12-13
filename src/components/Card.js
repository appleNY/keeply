export default function Card({ item, onDelete, onImageClick }) {
    const isImage = item.type === 'image';

    const handleImageClick = (e) => {
        if (isImage && onImageClick) {
            e.preventDefault();
            onImageClick(item.image);
        }
    };

    return (
        <div
            style={{
                position: 'relative',
                display: 'flex',
                gap: 'var(--spacing-md)',
                padding: 'var(--spacing-lg) 0',
                borderBottom: '1px solid var(--border-color)',
                textDecoration: 'none',
                color: 'inherit',
                alignItems: 'flex-start'
            }}
            className="card-hover"
        >
            <div style={{ flex: 1, minWidth: 0 }}>
                {/* Header: Icon + Site Name + URL */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                    {item.favicon ? (
                        <img
                            src={item.favicon}
                            alt=""
                            style={{
                                width: '24px',
                                height: '24px',
                                borderRadius: '50%',
                                backgroundColor: 'var(--bg-tertiary)',
                                padding: '2px'
                            }}
                        />
                    ) : (
                        <div style={{
                            width: '24px',
                            height: '24px',
                            borderRadius: '50%',
                            backgroundColor: 'var(--bg-tertiary)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '10px'
                        }}>
                            {item.siteName?.[0] || 'W'}
                        </div>
                    )}
                    <div style={{ display: 'flex', flexDirection: 'column', lineHeight: '1.2' }}>
                        <span style={{ fontSize: '0.9rem', color: 'var(--text-primary)', fontWeight: '500' }}>
                            {item.siteName || (item.url === '#' ? 'Image Upload' : new URL(item.url).hostname)}
                        </span>
                    </div>
                </div>

                {/* Title */}
                <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleImageClick}
                    style={{
                        display: 'block',
                        fontSize: '1.25rem',
                        fontWeight: '600',
                        color: '#8ab4f8', // Google-like blue for dark mode
                        marginBottom: '4px',
                        textDecoration: 'none',
                        lineHeight: '1.4',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        cursor: 'pointer'
                    }}
                    className="title-link"
                >
                    {item.title}
                </a>

                {/* Description */}
                {item.description && (
                    <p style={{
                        fontSize: '0.95rem',
                        color: 'var(--text-secondary)',
                        lineHeight: '1.6',
                        display: '-webkit-box',
                        WebkitLineClamp: '3',
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden'
                    }}>
                        {item.description}
                    </p>
                )}
            </div>

            {/* Thumbnail (Optional, on the right) */}
            {item.image && (
                <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleImageClick}
                    style={{
                        width: '100px',
                        height: '100px',
                        flexShrink: 0,
                        borderRadius: 'var(--radius-md)',
                        overflow: 'hidden',
                        border: '1px solid var(--border-color)',
                        cursor: 'pointer'
                    }}
                >
                    <img
                        src={item.image}
                        alt={item.title}
                        style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover'
                        }}
                    />
                </a>
            )}

            {/* Delete Button */}
            <button
                onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    onDelete(item.id);
                }}
                style={{
                    position: 'absolute',
                    top: 'var(--spacing-md)',
                    right: 0,
                    width: '24px',
                    height: '24px',
                    color: 'var(--text-muted)',
                    cursor: 'pointer',
                    border: 'none',
                    background: 'transparent',
                    fontSize: '1.2rem',
                    opacity: 0.5,
                    transition: 'opacity 0.2s',
                    zIndex: 10 // Ensure it's above the image
                }}
                className="delete-btn"
                title="삭제"
            >
                ×
            </button>

            <style jsx>{`
        .title-link:hover {
          text-decoration: underline !important;
        }
        .card-hover:hover .delete-btn {
          opacity: 1;
        }
      `}</style>
        </div>
    );
}
