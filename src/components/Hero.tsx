import React, { useState, useEffect } from 'react';
import { useSwipeable } from 'react-swipeable';
import styles from './Hero.module.css';

// Placeholder premium car images
const SLIDES = [
    {
        image: '/Toyota.jpg', // High-res local image
        alt: 'Premium Toyota vehicle'
    },
    {
        image: 'https://images.unsplash.com/photo-1617788138017-80ad40651399?q=80&w=2070&auto=format&fit=crop', // Dark luxury car
        alt: 'Premium dark luxury sports car side profile'
    }
];

const Hero: React.FC = () => {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    // Auto-play slideshow logic
    useEffect(() => {
        const slideInterval = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
        }, 5000); // 5 seconds duration

        return () => clearInterval(slideInterval);
    }, []);

    // Handlers for manual navigation
    const nextSlide = () => {
        setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
    };

    const prevSlide = () => {
        setCurrentSlide((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
    };

    // Mobile swipe support
    const swipeHandlers = useSwipeable({
        onSwipedLeft: nextSlide,
        onSwipedRight: prevSlide,
        trackMouse: true
    });

    const toggleMenu = () => {
        setMobileMenuOpen(!mobileMenuOpen);
    };

    const NAV_ITEMS = [
        { label: 'Shop New', href: '#' },
        { label: 'Shop Used', href: '#' },
        { label: 'Electric Vehicles', href: '#' },
        { label: 'Sell/Trade', href: '#' },
        { label: 'About Us', href: '#' },
    ];

    const TRUST_BADGES = [
        { text: 'Verified vehicles', icon: '✔' },
        { text: 'Serious buyers only', icon: '✔' },
        { text: 'Fast response', icon: '✔' },
    ];

    return (
        <section className={styles.heroContainer} {...swipeHandlers}>
            {/* Navbar - Fixed/Sticky top with Logo and Menu */}
            <nav className={styles.navbar}>
                <div className={styles.logo}>APEX</div>

                {/* Desktop Links */}
                <div className={styles.navItems}>
                    {NAV_ITEMS.map((item) => (
                        <a key={item.label} href={item.href} className={styles.navLink}>{item.label}</a>
                    ))}
                </div>

                {/* Mobile Menu Toggle */}
                <button
                    className={styles.mobileMenuToggle}
                    onClick={toggleMenu}
                    aria-label="Toggle menu"
                >
                    {mobileMenuOpen ? (
                        /* Close Icon */
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <line x1="18" y1="6" x2="6" y2="18"></line>
                            <line x1="6" y1="6" x2="18" y2="18"></line>
                        </svg>
                    ) : (
                        /* Hamburger Icon */
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <line x1="3" y1="12" x2="21" y2="12"></line>
                            <line x1="3" y1="6" x2="21" y2="6"></line>
                            <line x1="3" y1="18" x2="21" y2="18"></line>
                        </svg>
                    )}
                </button>
            </nav>

            {/* Mobile Menu Overlay */}
            <div className={`${styles.mobileMenu} ${mobileMenuOpen ? styles.open : ''}`}>
                {NAV_ITEMS.map((item) => (
                    <a
                        key={item.label}
                        href={item.href}
                        className={styles.mobileNavLink}
                        onClick={() => setMobileMenuOpen(false)}
                    >
                        {item.label}
                    </a>
                ))}
            </div>

            {/* Background Slideshow */}
            {SLIDES.map((slide, index) => (
                <div
                    key={index}
                    className={`${styles.slide} ${index === currentSlide ? styles.active : ''}`}
                    style={{ backgroundImage: `url(${slide.image})` }}
                    role="img"
                    aria-label={slide.alt}
                />
            ))}

            {/* Dark Overlay */}
            <div className={styles.overlay} />

            {/* Hero Content */}
            <div className={styles.content}>
                <div className={styles.dealerName}>Apex Auto Gallery</div>

                <h1 className={styles.headline}>
                    Drive Something Exceptional.
                </h1>

                <p className={styles.subtext}>
                    Clean titles. Verified documents. Nationwide delivery.
                </p>

                <a
                    href="https://wa.me/234XXXXXXXXXX"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.ctaButton}
                >
                    Chat With Us on WhatsApp
                </a>

                {/* Micro Trust Section - Transformed into badges */}
                <div className={styles.trustLine}>
                    {TRUST_BADGES.map((badge, index) => (
                        <div key={index} className={styles.trustBadge}>
                            <span className={styles.checkIcon}>
                                {/* Checkmark SVG icon */}
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                    <polyline points="20 6 9 17 4 12"></polyline>
                                </svg>
                            </span>
                            {badge.text}
                        </div>
                    ))}
                </div>
            </div>

            {/* Slide Indicators */}
            <div className={styles.indicators}>
                {SLIDES.map((_, index) => (
                    <div
                        key={index}
                        className={`${styles.indicator} ${index === currentSlide ? styles.active : ''}`}
                        onClick={() => setCurrentSlide(index)}
                        role="button"
                        aria-label={`Go to slide ${index + 1}`}
                    />
                ))}
            </div>
        </section>
    );
};

export default Hero;
