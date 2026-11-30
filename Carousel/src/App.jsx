import { useState, useEffect } from "react";
import "./App.css";

function App() {

  const images = [
    {
      url: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1200",
      title: "Explore the Mountains",
      description: "Discover the beauty of nature and breathtaking landscapes."
    },
    {
      url: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1200",
      title: "Peaceful Nature",
      description: "Experience peaceful moments surrounded by beautiful nature."
    },
    {
      url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200",
      title: "Tropical Paradise",
      description: "Escape to beautiful beaches and crystal-clear waters."
    },
    {
      url: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=1200",
      title: "Golden Sunrise",
      description: "Enjoy the magical beauty of a golden morning sunrise."
    },
    {
      url: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200",
      title: "Into the Forest",
      description: "Find adventure in the heart of the green wilderness."
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  // Next Image
  const nextImage = () => {
    setCurrentIndex((prevIndex) =>
      (prevIndex + 1) % images.length
    );
  };

  // Previous Image
  const prevImage = () => {
    setCurrentIndex((prevIndex) =>
      (prevIndex - 1 + images.length) % images.length
    );
  };

  // Automatic Image Rotation
  useEffect(() => {
    const interval = setInterval(() => {
      nextImage();
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  // Navigate using dots
  const goToImage = (index) => {
    setCurrentIndex(index);
  };

  return (
    <div className="main-container">

      <main className="carousel-section">

        <div className="section-heading">
          <span className="tag">IMAGE CAROUSEL</span>

        </div>

        <div className="carousel-card">

          <div className="image-container">

            <img
              key={currentIndex}
              src={images[currentIndex].url}
              alt={images[currentIndex].title}
              className="carousel-image"
            />

            <div className="image-overlay"></div>

            <div className="image-content">

              <span className="image-number">
                0{currentIndex + 1} / 0{images.length}
              </span>

            </div>

            <button
              className="nav-button prev"
              onClick={prevImage}
              aria-label="Previous image"
            >
              &#10094;
            </button>

            <button
              className="nav-button next"
              onClick={nextImage}
              aria-label="Next image"
            >
              &#10095;
            </button>

          </div>

          <div className="carousel-footer">

            <div className="dots">

              {images.map((image, index) => (
                <button
                  key={index}
                  className={`dot ${
                    currentIndex === index ? "active" : ""
                  }`}
                  onClick={() => goToImage(index)}
                  aria-label={`Go to image ${index + 1}`}
                />
              ))}

            </div>

            <p>
              {currentIndex + 1} OF {images.length} IMAGES
            </p>

          </div>

        </div>
      </main>

    </div>
  );
}

export default App;