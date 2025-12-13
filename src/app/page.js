'use client';

import { useState, useEffect } from 'react';
import AddLink from '@/components/AddLink';
import ImageUpload from '@/components/ImageUpload';
import Card from '@/components/Card';

export default function Home() {
  const [items, setItems] = useState([]);
  const [activeTab, setActiveTab] = useState('link');
  const [selectedImage, setSelectedImage] = useState(null); // New state for modal
  const [isLoaded, setIsLoaded] = useState(false); // To prevent hydration mismatch

  // 1. Load data when the app starts (Mounting)
  useEffect(() => {
    try {
      const savedItems = localStorage.getItem('keeply_items');
      if (savedItems) {
        setItems(JSON.parse(savedItems));
      }
    } catch (error) {
      console.error('Failed to load items from localStorage:', error);
      // Optional: clear corrupted data or notify user
    }
    setIsLoaded(true);
  }, []);

  // 2. Save data whenever 'items' changes (Updating)
  useEffect(() => {
    if (isLoaded) {
      try {
        localStorage.setItem('keeply_items', JSON.stringify(items));
      } catch (error) {
        if (error.name === 'QuotaExceededError') {
          alert('저장 용량이 부족합니다. 일부 항목을 삭제해주세요.');
        } else {
          console.error('Failed to save items to localStorage:', error);
        }
      }
    }
  }, [items, isLoaded]);

  const handleAddItem = (newItem) => {
    setItems((prev) => [newItem, ...prev]);
  };

  // Delete item by ID
  const handleDeleteItem = (idToDelete) => {
    if (window.confirm('정말 삭제하시겠습니까?')) {
      // Filter out the item whose ID matches idToDelete.
      // This creates a new array containing all items except the one to be deleted.
      setItems((prev) => prev.filter((item) => item.id !== idToDelete));
    }
  };

  // Prevent hydration mismatch by not rendering items until loaded
  if (!isLoaded) {
    return null; // or a loading spinner
  }

  return (
    <main className="container" style={{ paddingTop: 'var(--spacing-2xl)', paddingBottom: 'var(--spacing-2xl)' }}>
      <header style={{ marginBottom: 'var(--spacing-2xl)', textAlign: 'center' }}>
        <h1 style={{
          fontSize: '3rem',
          fontWeight: '800',
          background: 'linear-gradient(to right, #fff, #a1a1aa)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          marginBottom: 'var(--spacing-sm)'
        }}>
          Keeply
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem' }}>
          소중한 모든 것을 한곳에.
        </p>
      </header>

      <div style={{ maxWidth: '600px', margin: '0 auto var(--spacing-xl)' }}>
        <div style={{
          display: 'flex',
          gap: 'var(--spacing-md)',
          marginBottom: 'var(--spacing-md)',
          borderBottom: '1px solid var(--border-color)',
          paddingBottom: 'var(--spacing-sm)'
        }}>
          <button
            onClick={() => setActiveTab('link')}
            style={{
              color: activeTab === 'link' ? 'var(--text-primary)' : 'var(--text-muted)',
              fontWeight: activeTab === 'link' ? '600' : '400',
              padding: 'var(--spacing-xs) var(--spacing-sm)',
              position: 'relative'
            }}
          >
            링크 저장
            {activeTab === 'link' && (
              <div style={{
                position: 'absolute',
                bottom: '-9px',
                left: 0,
                right: 0,
                height: '2px',
                backgroundColor: 'var(--accent-primary)'
              }} />
            )}
          </button>
          <button
            onClick={() => setActiveTab('image')}
            style={{
              color: activeTab === 'image' ? 'var(--text-primary)' : 'var(--text-muted)',
              fontWeight: activeTab === 'image' ? '600' : '400',
              padding: 'var(--spacing-xs) var(--spacing-sm)',
              position: 'relative'
            }}
          >
            이미지 업로드
            {activeTab === 'image' && (
              <div style={{
                position: 'absolute',
                bottom: '-9px',
                left: 0,
                right: 0,
                height: '2px',
                backgroundColor: 'var(--accent-primary)'
              }} />
            )}
          </button>
        </div>

        {activeTab === 'link' ? (
          <AddLink onAdd={handleAddItem} />
        ) : (
          <ImageUpload onAdd={handleAddItem} />
        )}
      </div>

      {items.length === 0 ? (
        <div style={{
          textAlign: 'center',
          padding: 'var(--spacing-2xl)',
          color: 'var(--text-muted)',
          border: '1px dashed var(--border-color)',
          borderRadius: 'var(--radius-lg)'
        }}>
          아직 저장된 항목이 없습니다.<br />
          위 입력창을 통해 링크나 이미지를 추가해보세요.
        </div>
      ) : (
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 'var(--spacing-sm)',
          maxWidth: '800px',
          margin: '0 auto'
        }}>
          {items.map((item) => (
            <Card
              key={item.id}
              item={item}
              onDelete={handleDeleteItem}
              onImageClick={setSelectedImage} // Pass the handler
            />
          ))}
        </div>
      )}

      {/* Image Modal Overlay */}
      {selectedImage && (
        <div
          onClick={() => setSelectedImage(null)} // Close on background click
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.85)',
            zIndex: 9999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '2rem',
            cursor: 'zoom-out'
          }}
        >
          <img
            src={selectedImage}
            alt="Full preview"
            style={{
              maxWidth: '100%',
              maxHeight: '100%',
              objectFit: 'contain',
              borderRadius: '8px',
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)'
            }}
            onClick={(e) => e.stopPropagation()} // Prevent closing when clicking the image itself? Actually, clicking user usually wants to close too, or maybe not. Standard lightbox usually closes on bg click. Let's make image click do nothing (so they can see it) and bg click closes.
          />

          <button
            onClick={() => setSelectedImage(null)}
            style={{
              position: 'absolute',
              top: '20px',
              right: '20px',
              background: 'none',
              border: 'none',
              color: 'white',
              fontSize: '2rem',
              cursor: 'pointer',
              padding: '10px'
            }}
          >
            ×
          </button>
        </div>
      )}
    </main>
  );
}
