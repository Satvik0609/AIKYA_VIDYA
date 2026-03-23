import React from "react";
import "./VideoGalleryContent.css";

const videos = [
  "3JHf4GVqq3E",
  "Fu2jZLm4QUw",
  "QT9teszsADA",
  "8RMcvuAH9Ok",
  "277t-iPOApU",
  "la5h0OAKzfQ"
];

const VideoGalleryContent = () => {
  return (
    <section className="video-gallery">
      <div className="video-container">
        <div className="video-grid">
          {videos.map((id, index) => (
            <div className="video-item" key={index}>
              <iframe
                src={`https://www.youtube.com/embed/${id}`}
                title={`video-${index}`}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default VideoGalleryContent;