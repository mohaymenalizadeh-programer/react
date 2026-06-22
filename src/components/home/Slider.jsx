import React, { useState, useEffect } from 'react';
import './Slider.css';

const Slider = () => {
  const [index, setIndex] = useState(0);
  
  const images = [
    "/sliderimg/1.webp",
    "/sliderimg/2.webp",
    "/sliderimg/3.webp",
    "/sliderimg/4.webp"
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((index + 1) % images.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [index, images.length]);

  return (
    <div className="slider">
      <div className="slide active">
        <img src={images[index]} alt="slider" />
      </div>

      <div className="slider-controls">
        <span className="prev" onClick={() => setIndex((index - 1 + images.length) % images.length)}>&#10094;</span>
        <span className="next" onClick={() => setIndex((index + 1) % images.length)}>&#10095;</span>
      </div>

      <div className="slider-dots">
        {images.map((_, i) => (
          <span key={i} className={`dot ${i === index ? 'active-dot' : ''}`} onClick={() => setIndex(i)}></span>
        ))}
      </div>
      
    </div>
  );
};

export default Slider;