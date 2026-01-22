import React, { useState, useEffect, useRef } from 'react';
import { useSwipeable } from 'react-swipeable';
import styles from './FeaturedCars.module.css';

// Types
type Car = {
    id: string;
    name: string;
    price: string;
    image: string;
    specs: {
        mileage: string;
        transmission: string;
        fuel: string;
    };
    badge?: string;
    whatsappLink: string;
};

// Featured Cars Data
const FEATURED_CARS: Car[] = [
    {
        id: '1',
        name: 'Mercedes-Benz GLE 450',
        price: '₦85,000,000',
        image: 'https://images.unsplash.com/photo-1606152421802-db97b9c7a11b?q=80&w=2074&auto=format&fit=crop', // GLE or similar SUV
        specs: { mileage: '12k km', transmission: 'Auto', fuel: 'Petrol' },
        badge: 'Top Pick',
        whatsappLink: 'https://wa.me/234XXXXXXXXXX?text=I+am+interested+in+Mercedes+GLE+450'
    },
    {
        id: '2',
        name: 'Toyota Land Cruiser 300',
        price: '₦145,000,000',
        image: '/Toyota.jpg',
        specs: { mileage: '500 km', transmission: 'Auto', fuel: 'Petrol' },
        badge: 'New Arrival',
        whatsappLink: 'https://wa.me/234XXXXXXXXXX?text=I+am+interested+in+Toyota+Land+Cruiser+300'
    },
    {
        id: '3',
        name: 'Lexus LX 600',
        price: '₦220,000,000',
        image: '/Lexus.jpg',
        specs: { mileage: 'Brand New', transmission: 'Auto', fuel: 'Petrol' },
        badge: 'Luxury',
        whatsappLink: 'https://wa.me/234XXXXXXXXXX?text=I+am+interested+in+Lexus+LX+600'
    },
    {
        id: '4',
        name: 'BMW X6 M Competition',
        price: '₦95,000,000',
        image: '/BMW.jpg',
        specs: { mileage: '8k km', transmission: 'Auto', fuel: 'Petrol' },
        whatsappLink: 'https://wa.me/234XXXXXXXXXX?text=I+am+interested+in+BMW+X6+M'
    },
    {
        id: '5',
        name: 'Honda Accord 2022',
        price: '₦28,000,000',
        image: '/Honda.jpg',
        specs: { mileage: '15k km', transmission: 'Auto', fuel: 'Petrol' },
        badge: 'Best Value',
        whatsappLink: 'https://wa.me/234XXXXXXXXXX?text=I+am+interested+in+Honda+Accord'
    },
    {
        id: '6',
        name: 'Mercedes-Benz G63 AMG',
        price: '₦250,000,000',
        image: '/Mercedes.jpg',
        specs: { mileage: '2k km', transmission: 'Auto', fuel: 'Petrol' },
        badge: 'Hot Deal',
        whatsappLink: 'https://wa.me/234XXXXXXXXXX?text=I+am+interested+in+G63+AMG'
    },
];

const FeaturedCars: React.FC = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [slidesPerPage, setSlidesPerPage] = useState(4);
    const trackRef = useRef<HTMLDivElement>(null);

    // Responsive slides per page
    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth <= 768) setSlidesPerPage(1);
            else if (window.innerWidth <= 1024) setSlidesPerPage(2);
            else setSlidesPerPage(4);
        };

        handleResize(); // Init
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    // Only auto-play on desktop/tablet to avoid interfering with mobile scroll
    useEffect(() => {
        if (window.innerWidth <= 768) return; // Disable JS autoplay on mobile, use native scroll

        const interval = setInterval(() => {
            nextSlide();
        }, 6000); // 6s interval

        return () => clearInterval(interval);
    }, [currentIndex, slidesPerPage]);

    const maxIndex = Math.max(0, FEATURED_CARS.length - slidesPerPage);

    const nextSlide = () => {
        setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
    };

    const prevSlide = () => {
        setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
    };

    // Swipe handlers for desktop/tablet touch (mobile uses native scroll)
    const handlers = useSwipeable({
        onSwipedLeft: nextSlide,
        onSwipedRight: prevSlide,
        trackMouse: true,
        preventScrollOnSwipe: true
    });

    const isMobile = typeof window !== 'undefined' && window.innerWidth <= 768;

    return (
        <section className={styles.section}>
            <h2 className={styles.headline}>Our Featured Cars</h2>
            <p className={styles.subtext}>Handpicked vehicles with verified documents and clean titles</p>

            <div className={styles.carouselContainer} {...(!isMobile ? handlers : {})}>
                <div
                    className={styles.sliderTrack}
                    ref={trackRef}
                    style={
                        !isMobile
                            ? { transform: `translateX(-${currentIndex * (100 / slidesPerPage)}%)` }
                            : {}
                    }
                >
                    {FEATURED_CARS.map((car) => (
                        <a
                            key={car.id}
                            href={car.whatsappLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.card}
                        >
                            <div className={styles.imageContainer}>
                                {car.badge && <span className={styles.badge}>{car.badge}</span>}
                                <img src={car.image} alt={car.name} className={styles.image} loading="lazy" />
                            </div>

                            <div className={styles.content}>
                                <h3 className={styles.carName}>{car.name}</h3>
                                <div className={styles.price}>{car.price}</div>

                                <div className={styles.specs}>
                                    <span className={styles.specItem}>
                                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                                        {car.specs.mileage}
                                    </span>
                                    <span className={styles.specItem}>
                                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M12 19l-7-7 7-7" /></svg>
                                        {car.specs.transmission}
                                    </span>
                                    <span className={styles.specItem}>
                                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"></path><path d="M12 5v14"></path></svg>
                                        {car.specs.fuel}
                                    </span>
                                </div>

                                <div className={styles.ctaButton}>
                                    {/* WhatsApp Icon */}
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                                    </svg>
                                    Chat on WhatsApp
                                </div>
                            </div>
                        </a>
                    ))}
                </div>
            </div>

            {/* Desktop Controls */}
            <div className={`${styles.controls} ${isMobile ? styles.hidden : ''}`}>
                <button
                    className={styles.controlBtn}
                    onClick={prevSlide}
                    aria-label="Previous Slide"
                >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 18l-6-6 6-6" /></svg>
                </button>
                <button
                    className={styles.controlBtn}
                    onClick={nextSlide}
                    aria-label="Next Slide"
                >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 18l6-6-6-6" /></svg>
                </button>
            </div>
        </section>
    );
};

export default FeaturedCars;
