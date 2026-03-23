import React from "react";
import "./DocumentsContent.css";

const DocumentsContent = () => {
  return (
    <section className="documents-section">

      {/* TITLE */}
      <h2 className="documents-title">Documents & Downloads</h2>

      {/* DOCUMENT GRID */}
      <div className="documents-grid">

        {/* ITEM 1 */}
        <div className="doc-item">
          <h5>HKM INDIA 12A</h5>
          <a
            href="https://aikyavidya.org/new/wp-content/uploads/2024/03/Annex-1-HKMI-12A-NEW.pdf"
            target="_blank"
            rel="noreferrer"
            className="doc-btn"
          >
            View Document
          </a>
        </div>

        {/* ITEM 2 */}
        <div className="doc-item">
          <h5>HKM INDIA 80G</h5>
          <a
            href="https://aikyavidya.org/new/wp-content/uploads/2024/03/HKM-I-80G-NEW.pdf"
            target="_blank"
            rel="noreferrer"
            className="doc-btn"
          >
            View Document
          </a>
        </div>

        {/* ITEM 3 */}
        <div className="doc-item">
          <h5>HKM INDIA CSR Reg</h5>
          <a
            href="https://aikyavidya.org/new/wp-content/uploads/2024/03/CSR-Regn-MCA.pdf"
            target="_blank"
            rel="noreferrer"
            className="doc-btn"
          >
            View Document
          </a>
        </div>

      </div>

    </section>
  );
};

export default DocumentsContent;