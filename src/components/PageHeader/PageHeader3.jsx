import React from "react";
import "./PageHeader.css";

const PageHeader = () => {
  return (
    <div className="page-header">
      <div className="overlay">
        <h1>Contact</h1>
        <p>
          Home <span>›</span> Contact
        </p>
      </div>
    </div>
  );
};

export default PageHeader;