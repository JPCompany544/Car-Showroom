import React, { useState } from 'react';
import styles from './BrandStyleSelector.module.css';

// Types
type SelectionItem = {
    id: string;
    name: string;
    image: string;
    link: string; // WhatsApp link
};

// Data: Brands
const BRANDS: SelectionItem[] = [
    {
        id: 'mercedes',
        name: 'Mercedes-Benz',
        image: '/Mercedes.jpg',
        link: 'https://wa.me/234XXXXXXXXXX?text=I+am+interested+in+Mercedes-Benz+cars'
    },
    {
        id: 'toyota',
        name: 'Toyota',
        image: '/Toyota.jpg',
        link: 'https://wa.me/234XXXXXXXXXX?text=I+am+interested+in+Toyota+cars'
    },
    {
        id: 'lexus',
        name: 'Lexus',
        image: '/Lexus.jpg',
        link: 'https://wa.me/234XXXXXXXXXX?text=I+am+interested+in+Lexus+cars'
    },
    {
        id: 'bmw',
        name: 'BMW',
        image: '/BMW.jpg',
        link: 'https://wa.me/234XXXXXXXXXX?text=I+am+interested+in+BMW+cars'
    },
    {
        id: 'honda',
        name: 'Honda',
        image: '/Honda.jpg',
        link: 'https://wa.me/234XXXXXXXXXX?text=I+am+interested+in+Honda+cars'
    },
    {
        id: 'ford',
        name: 'Ford',
        image: 'https://images.unsplash.com/photo-1551830820-330a71b99659?q=80&w=2070&auto=format&fit=crop', // Mustang
        link: 'https://wa.me/234XXXXXXXXXX?text=I+am+interested+in+Ford+cars'
    },
];

// Data: Styles
const STYLES: SelectionItem[] = [
    {
        id: 'suv',
        name: 'SUVs',
        image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?q=80&w=2071&auto=format&fit=crop', // Premium Range Rover/SUV
        link: 'https://wa.me/234XXXXXXXXXX?text=I+am+interested+in+SUVs'
    },
    {
        id: 'sedan',
        name: 'Sedans',
        image: 'https://images.unsplash.com/photo-1542362567-b07e54358753?q=80&w=2070&auto=format&fit=crop', // Clean sports sedan
        link: 'https://wa.me/234XXXXXXXXXX?text=I+am+interested+in+Sedans'
    },
    {
        id: 'luxury',
        name: 'Luxury',
        image: 'https://images.unsplash.com/photo-1503376763036-066120622c74?q=80&w=2070&auto=format&fit=crop', // Rolls Royce or Bentley
        link: 'https://wa.me/234XXXXXXXXXX?text=I+am+interested+in+Luxury+cars'
    },
    {
        id: 'trucks',
        name: 'Trucks',
        image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?q=80&w=2070&auto=format&fit=crop', // Raptor or similar
        link: 'https://wa.me/234XXXXXXXXXX?text=I+am+interested+in+Trucks'
    },
];

const BrandStyleSelector: React.FC = () => {
    const [activeTab, setActiveTab] = useState<'brands' | 'styles'>('brands');

    const displayItems = activeTab === 'brands' ? BRANDS : STYLES;

    return (
        <section className={styles.section}>
            {/* Design Headline */}
            <h2 className={styles.headline}>
                Select a Brand or Vehicle Style<br />to Begin Shopping
            </h2>

            {/* Toggle Tabs */}
            <div className={styles.tabs} role="tablist">
                <button
                    className={`${styles.tab} ${activeTab === 'brands' ? styles.active : ''}`}
                    onClick={() => setActiveTab('brands')}
                    role="tab"
                    aria-selected={activeTab === 'brands'}
                >
                    Shop Brands
                </button>
                <button
                    className={`${styles.tab} ${activeTab === 'styles' ? styles.active : ''}`}
                    onClick={() => setActiveTab('styles')}
                    role="tab"
                    aria-selected={activeTab === 'styles'}
                >
                    Shop Styles
                </button>
            </div>

            {/* Content Grid */}
            <div className={styles.grid}>
                {displayItems.map((item) => (
                    <a
                        key={item.id}
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.card}
                    >
                        <div className={styles.imageContainer}>
                            <img src={item.image} alt={item.name} className={styles.image} />
                        </div>
                        <div className={styles.cardContent}>
                            <h3 className={styles.itemName}>{item.name}</h3>
                            {/* Arrow Icon appearing on hover */}
                            <svg className={styles.arrowIcon} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                            </svg>
                        </div>
                    </a>
                ))}
            </div>
        </section>
    );
};

export default BrandStyleSelector;
