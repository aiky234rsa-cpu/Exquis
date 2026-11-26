import { useEffect, useState } from "react";

import "./HeroSlider.css"

function HeroSlider({ images }) {
    const [currentImage, setCurrentImage] = useState(0);

    function nextImage() {
        setCurrentImage((currentImage + 1) % images.length);
    }

    function previousImage() {
        setCurrentImage((currentImage - 1 + images.length) % images.length);
    }

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentImage(currentImage =>
                (currentImage + 1) % images.length
            );
        }, 5000);

        return () => clearInterval(interval);
    }, [images.length]);

    return (
        <section className="hero-slider">
            <img
                key={currentImage}
                src={images[currentImage]}
                alt="banner"
                className="hero-image"
            />
            <button className="slider-button slider-left" onClick={previousImage} aria-label="Previous Image"><i className="bi bi-chevron-left"></i></button>
            <button className="slider-button slider-right" onClick={nextImage}><i className="bi bi-chevron-right" aria-label="Next Image Image"></i></button>
        </section>
    );
}

export default HeroSlider