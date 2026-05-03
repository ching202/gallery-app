import { useState } from "react";
import "./Gallery.css";

export const images = [
  {
    id: 1,
    url: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38",
    description: "Homemade pizza with fresh toppings",
  },
  {
    id: 2,
    url: "https://images.unsplash.com/photo-1565958011703-44f9829ba187",
    description: "Strawberry dessert cake",
  },
  {
    id: 3,
    url: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe",
    description: "Fresh healthy salad bowl",
  },
  {
    id: 4,
    url: "https://images.unsplash.com/photo-1550547660-d9450f859349",
    description: "Classic burger and fries",
  },
];

function Gallery() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const currentImage = images[currentIndex];

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const handleNext = () => {
    if (currentIndex < images.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  return (
    <div className="gallery-container">
      <h1>Interactive Recipe Gallery</h1>

      <div className="gallery-card">
        <img
          src={currentImage.url}
          alt={currentImage.description}
          className="gallery-image"
        />

        <h2>{currentImage.description}</h2>

        <p>
          Image {currentIndex + 1} of {images.length}
        </p>

        <div className="button-row">
          <button onClick={handlePrevious} disabled={currentIndex === 0}>
            Previous
          </button>

          <button
            onClick={handleNext}
            disabled={currentIndex === images.length - 1}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}

export default Gallery;