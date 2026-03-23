import React from "react";
import "./PageHeader.css";

const PageHeader = () => {
  return (
    <div className="page-header">
      <div className="overlay">
        <h1>Documents & Downloads</h1>
        <p>
          Home <span>›</span> Documents & Downloads
        </p>
      </div>
    </div>
  );
};

export default PageHeader;