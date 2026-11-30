# Ex05 Image Carousel
## Date: 30-11-2026

## AIM:
To create a Image Carousel using React 

## ALGORITHM:
### STEP 1 Initial Setup:
Input: A list of images to display in the carousel.

Output: A component displaying the images with navigation controls (e.g., next/previous buttons).

### Step 2 State Management:
Use a state variable (currentIndex) to track the index of the current image displayed.

The carousel starts with the first image, so initialize currentIndex to 0.

### Step 3 Navigation Controls:
Next Image: When the "Next" button is clicked, increment currentIndex.

If currentIndex is at the end of the image list (last image), loop back to the first image using modulo:
currentIndex = (currentIndex + 1) % images.length;

Previous Image: When the "Previous" button is clicked, decrement currentIndex.

If currentIndex is at the beginning (first image), loop back to the last image:
currentIndex = (currentIndex - 1 + images.length) % images.length;

### Step 4 Displaying the Image:
The currentIndex determines which image is displayed.

Using the currentIndex, display the corresponding image from the images list.

### Step 5 Auto-Rotation:
Set an interval to automatically change the image after a set amount of time (e.g., 3 seconds).

Use setInterval to call the nextImage() function at regular intervals.

Clean up the interval when the component unmounts using clearInterval to prevent memory leaks.

## PROGRAM:

### App.jsx
```jsx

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
          <span className="tag">IMAGE GALLERY</span>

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
```

### App.css

```css
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap');

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

.main-container {
  min-height: 100vh;
  background:
    radial-gradient(circle at 10% 20%, #30205c 0%, transparent 35%),
    radial-gradient(circle at 90% 80%, #153b63 0%, transparent 35%),
    linear-gradient(135deg, #090b20, #15132e, #071b30);

  color: white;
  font-family: 'Poppins', sans-serif;
  overflow: hidden;
}

/* Header */

.header {
  width: 100%;
  padding: 25px 8%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid rgba(255,255,255,0.1);
}

.header h2 {
  font-size: 25px;
  font-weight: 800;
  letter-spacing: 2px;
}

.header h2 span {
  color: #a78bfa;
}

.header p {
  font-size: 11px;
  letter-spacing: 3px;
  color: #aaa9c5;
}

/* Main Section */

.carousel-section {
  max-width: 1050px;
  margin: auto;
  padding: 55px 25px 30px;
}

.section-heading {
  text-align: center;
  margin-bottom: 35px;
}

.tag {
  display: inline-block;
  padding: 8px 18px;
  border: 1px solid rgba(167,139,250,0.5);
  border-radius: 30px;
  color: #c4b5fd;
  font-size: 11px;
  letter-spacing: 2px;
  margin-bottom: 18px;
}

.section-heading h1 {
  font-size: clamp(30px, 5vw, 48px);
  font-weight: 700;
  line-height: 1.3;
}

.section-heading h1 span {
  background: linear-gradient(90deg, #a78bfa, #60a5fa);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.section-heading p {
  color: #aaa9c5;
  font-size: 14px;
  margin-top: 12px;
}

/* Carousel Card */

.carousel-card {
  background: rgba(255,255,255,0.07);
  border: 1px solid rgba(255,255,255,0.15);
  border-radius: 22px;
  padding: 12px;
  backdrop-filter: blur(15px);
  box-shadow: 0 25px 70px rgba(0,0,0,0.4);
}

/* Image */

.image-container {
  height: 440px;
  position: relative;
  overflow: hidden;
  border-radius: 15px;
  background: #15132e;
}

.carousel-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  animation: imageAnimation 0.8s ease;
}

@keyframes imageAnimation {
  from {
    opacity: 0.4;
    transform: scale(1.06);
  }

  to {
    opacity: 1;
    transform: scale(1);
  }
}

/* Image Overlay */

.image-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    to top,
    rgba(5,8,25,0.9),
    transparent 70%
  );
}

/* Image Content */

.image-content {
  position: absolute;
  bottom: 35px;
  left: 40px;
  right: 40px;
  z-index: 2;
}

.image-number {
  color: #c4b5fd;
  font-size: 12px;
  letter-spacing: 3px;
}

.image-content h2 {
  font-size: 32px;
  margin: 10px 0;
  font-weight: 700;
}

.image-content p {
  color: #e0e0ed;
  font-size: 14px;
}

/* Navigation Buttons */

.nav-button {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 48px;
  height: 48px;
  border-radius: 50%;
  border: 1px solid rgba(255,255,255,0.4);
  background: rgba(15,15,35,0.55);
  color: white;
  font-size: 19px;
  cursor: pointer;
  z-index: 3;
  backdrop-filter: blur(10px);
  transition: 0.3s;
}

.nav-button:hover {
  background: #8b5cf6;
  border-color: #8b5cf6;
  transform: translateY(-50%) scale(1.1);
}

.prev {
  left: 20px;
}

.next {
  right: 20px;
}

/* Footer */

.carousel-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 15px 10px;
}

.carousel-footer p {
  font-size: 11px;
  color: #aaa9c5;
  letter-spacing: 2px;
}

/* Navigation Dots */

.dots {
  display: flex;
  align-items: center;
  gap: 10px;
}

.dot {
  width: 9px;
  height: 9px;
  border: none;
  border-radius: 20px;
  background: #625d7c;
  cursor: pointer;
  transition: 0.3s;
}

.dot.active {
  width: 30px;
  background: linear-gradient(90deg, #a78bfa, #60a5fa);
}

/* Bottom Text */

.bottom-text {
  text-align: center;
  margin-top: 30px;
  color: #aaa9c5;
  font-size: 13px;
  letter-spacing: 1px;
}

.bottom-text span {
  color: #a78bfa;
}

/* Page Footer */

footer {
  text-align: center;
  padding: 25px;
  color: #77758f;
  font-size: 11px;
  letter-spacing: 1px;
  border-top: 1px solid rgba(255,255,255,0.08);
}

/* Responsive Design */

@media (max-width: 600px) {

  .header {
    padding: 20px;
  }

  .header h2 {
    font-size: 19px;
  }

  .header p {
    font-size: 9px;
  }

  .carousel-section {
    padding: 40px 15px;
  }

  .image-container {
    height: 350px;
  }

  .image-content {
    left: 20px;
    right: 20px;
    bottom: 25px;
  }

  .image-content h2 {
    font-size: 23px;
  }

  .image-content p {
    font-size: 12px;
  }

  .nav-button {
    width: 38px;
    height: 38px;
    font-size: 15px;
  }

  .prev {
    left: 10px;
  }

  .next {
    right: 10px;
  }

  .carousel-footer {
    padding: 15px 5px 5px;
  }

}

```
### index.css

```css
code {
  font-size: 15px;
  line-height: 135%;
  padding: 4px 8px;
  background: var(--code-bg);
}
html {
  scroll-behavior: smooth;
}

body {
  margin: 0;
  min-width: 320px;
  min-height: 100vh;
}
```

### main.jsx

```jsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

```


## OUTPUT

![alt text](Carousel/img/image.png)

<br>

![alt text](Carousel/img/image-1.png)


## RESULT
The program for creating Image Carousel using React is executed successfully.