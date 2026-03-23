import React from "react";
import "./PageHeader.css";

const PageHeader = () => {
  return (
    <div className="page-header">
      <div className="overlay">
        <h1>PhotoGallery</h1>
        <p>
          Home <span>›</span> PhotoGallery
        </p>
      </div>
    </div>
  );
};

export default PageHeader;