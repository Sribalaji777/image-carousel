
import React, { useState, useEffect } from 'react';
import './Carousel.css';

function Carousel() {
  const images = [
    '/1.jpg',
    '/2.jpg',
    '/3.jpg'
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const nextImage = () => {
    setCurrentIndex((currentIndex + 1) % images.length);
  };

  const previousImage = () => {
    setCurrentIndex(
      (currentIndex - 1 + images.length) % images.length
    );
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex(index => (index + 1) % images.length);
    }, 3000);

    return () => clearInterval(timer);
  }, [images.length]);

  return (
    <div className="carousel">
      <h2>Image Carousel</h2>

      <img
        src={images[currentIndex]}
        alt="Carousel"
      />

      <br />

      <button onClick={previousImage}>Previous</button>
      <button onClick={nextImage}>Next</button>
    </div>
  );
}

export default Carousel;
