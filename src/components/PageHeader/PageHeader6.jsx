import React from "react";
import "./PageHeader.css";

const PageHeader = () => {
  return (
    <div className="page-header">
      <div className="overlay">
        <h1>VideoGallery</h1>
        <p>
          Home <span>›</span> VideoGallery
        </p>
      </div>
    </div>
  );
};

export default PageHeader;