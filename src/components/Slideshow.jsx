import { useState, useEffect } from 'react';
import './Slideshow.css';

const slides = [
    {
        title: '🏆 Defence Premier League 2026',
        description: 'Be part of the ultimate cricket showdown of the year!'
    },
    {
        title: '📅 January 2026',
        description: 'Mark your calendars - Registration closes soon!'
    }
];

function Slideshow() {
    const [currentSlide, setCurrentSlide] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % slides.length);
        }, 4000);

        return () => clearInterval(timer);
    }, []);

    const handleIndicatorClick = (index) => {
        setCurrentSlide(index);
    };

    return (
        <section className="slideshow-container glass-panel">
            {slides.map((slide, index) => (
                <div
                    key={index}
                    className={`slide ${index === currentSlide ? 'active' : ''}`}
                >
                    <div className="slide-content">
                        <h2>{slide.title}</h2>
                        <p>{slide.description}</p>
                    </div>
                </div>
            ))}

            <div className="slide-indicators">
                {slides.map((_, index) => (
                    <span
                        key={index}
                        className={`indicator ${index === currentSlide ? 'active' : ''}`}
                        onClick={() => handleIndicatorClick(index)}
                    />
                ))}
            </div>
        </section>
    );
}

export default Slideshow;
