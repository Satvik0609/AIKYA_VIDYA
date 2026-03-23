import React from "react";
import "./PhotoGalleryContent.css";

const images = [
  "https://aikyavidya.org/new/wp-content/uploads/2023/12/IMG_0003.jpg",
  "https://aikyavidya.org/new/wp-content/uploads/2023/12/IMG_0004.jpg",
  "https://aikyavidya.org/new/wp-content/uploads/2023/12/IMG_0006.jpg",
  "https://aikyavidya.org/new/wp-content/uploads/2023/12/03-School-Education-1.jpg",
  "https://aikyavidya.org/new/wp-content/uploads/2023/12/04-School-Education.jpg",
  "https://aikyavidya.org/new/wp-content/uploads/2023/12/05-Value-Education.jpg",
  "https://aikyavidya.org/new/wp-content/uploads/2023/12/06-Value-Education.jpg",
  "https://aikyavidya.org/new/wp-content/uploads/2023/12/07-Food-Distribution-1.jpg",
  "https://aikyavidya.org/new/wp-content/uploads/2023/12/08-Food-Distribution-1.jpg",
  "https://aikyavidya.org/new/wp-content/uploads/2023/12/12-Life-Skills-Public-Speaking.jpg",
  "https://aikyavidya.org/new/wp-content/uploads/2023/12/13-Art-Of-Parenting.jpg",
  "https://aikyavidya.org/new/wp-content/uploads/2023/12/14-Art-Of-Parenting.jpg",
  "https://aikyavidya.org/new/wp-content/uploads/2023/12/09-Wellness.jpg",
  "https://aikyavidya.org/new/wp-content/uploads/2023/12/10-Wellness.jpg",
  "https://aikyavidya.org/new/wp-content/uploads/2023/12/IMG_0011-scaled.jpg",
  "https://aikyavidya.org/new/wp-content/uploads/2023/12/IMG_0055-scaled.jpg",
  "https://aikyavidya.org/new/wp-content/uploads/2023/12/IMG_0053-scaled.jpg",
  "https://aikyavidya.org/new/wp-content/uploads/2023/12/08-Food-Distribution-scaled.jpg",
  "https://aikyavidya.org/new/wp-content/uploads/2023/12/07-Food-Distribution-scaled.jpg",
  "https://aikyavidya.org/new/wp-content/uploads/2023/12/11-Life-Skills-Plantations-scaled.jpg"
];

const PhotoGalleryContent = () => {
  return (
    <section className="photo-gallery">
      <div className="gallery-container">
        <div className="masonry">
          {images.map((img, index) => (
            <div className="masonry-item" key={index}>
              <img src={img} alt="gallery" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PhotoGalleryContent;