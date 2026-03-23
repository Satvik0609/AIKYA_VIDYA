// import React from "react";
// import "./Footer.css";

// const Footer = () => {
//   return (
//     <footer className="footer">

//       <div className="footer-container">

//         {/* COLUMN 1 */}
//         <div className="footer-col">
//           <h2 className="footer-logo">AIKYA VIDYA</h2>

//           <p>
//             The purpose of education is to develop all round and well-balanced
//             students.
//           </p>

//           <p>
//             “AIKYA VIDYA” is designed for students of classes 1st to 10th,
//             especially in rural areas.
//           </p>

//           <button className="footer-btn">DONATE NOW ❤</button>
//         </div>

//         {/* COLUMN 2 */}
//         <div className="footer-col">
//           <h3>CONTACTS</h3>
//           <p>NBT Nagar, Road No 12, Banjara Hills, Hyderabad</p>
//           <p>connect@aikyavidya.org</p>
//           <p>+91 73868 98991</p>
//         </div>

//         {/* COLUMN 3 */}
//         <div className="footer-col">
//           <h3>QUICK LINKS</h3>
//           <p>Initiative – Food</p>
//           <p>Initiative – Education</p>
//           <p>Initiative – Values</p>
//           <p>CSR Applicability</p>
//           <p>CSR Partners</p>
//           <p>Become a Volunteer</p>
//         </div>

//         {/* COLUMN 4 */}
//         <div className="footer-col">
//           <h3>ASSOCIATED TRUSTS</h3>
//           <p>Akshaya Patra</p>
//           <p>Hare Krishna Charites</p>
//           <p>Hare Krishna Movement</p>
//         </div>

//       </div>

//     </footer>
//   );
// };

// export default Footer;





// import React from "react";
// import "./Footer.css";

// const Footer = () => {
//   return (
//     <footer className="footer">

//       <div className="footer-container">

//         {/* COLUMN 1 */}
//         <div className="footer-col">
//           <h2 className="footer-logo">AIKYA VIDYA</h2>

//           <p>
//             The purpose of education is to develop all round and well-balanced students.
//           </p>

//           <p>
//             "AIKYA VIDYA" is designed for students of classes 1st to 10th,
//             especially in rural areas.
//           </p>

//           <button className="footer-btn">DONATE NOW ❤</button>
//         </div>

//         {/* COLUMN 2 */}
//         <div className="footer-col">
//           <h3>CONTACTS</h3>

//           <p>📍 NBT Nagar, Road No 12, Banjara Hills,<br />Hyderabad - 500034</p>
//           <p>✉ connect@aikyavidya.org</p>
//           <p>📞 +91 73868 98991</p>

//           <div className="social-icons">
//             <span>📷</span>
//             <span>📘</span>
//             <span>▶</span>
//             <span>🐦</span>
//           </div>
//         </div>

//         {/* COLUMN 3 */}
//         <div className="footer-col">
//           <h3>QUICK LINKS</h3>

//           <p>Initiative – Food</p>
//           <p>Initiative – Education</p>
//           <p>Initiative – Values</p>
//           <p>CSR Applicability</p>
//           <p>CSR Partners</p>
//           <p>Become a Volunteer</p>
//           <p>Media Presence</p>
//         </div>

//         {/* COLUMN 4 */}
//         <div className="footer-col">
//           <h3>ASSOCIATED TRUSTS</h3>

//           <p>Akshaya Patra</p>
//           <p>Hare Krishna Charites</p>
//           <p>Hare Krishna Movement</p>
//         </div>

//       </div>

//       {/* 🔥 BOTTOM BAR */}
//       <div className="footer-bottom">
//         <div className="footer-bottom-left">
//           <span>Terms & Conditions</span>
//           <span>|</span>
//           <span>Privacy Policy</span>
//           <span>|</span>
//           <span>Refund Policy</span>
//         </div>

//         <div className="footer-bottom-right">
//           Copyright © 2023 | Aikya Vidya
//         </div>
//       </div>

//       {/* 🔥 SCROLL TOP BUTTON */}
//       <div className="scroll-top">↑</div>

//     </footer>
//   );
// };

// export default Footer;





import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* LEFT */}
        <div className="footer-col">
          <h2 className="footer-logo">AIKYA VIDYA</h2>

          <p>
            The purpose of education is to develop all round and well-balanced students.
          </p>

          <p>
            “AIKYA VIDYA” is designed for students of classes 1st to 10th,
            especially in rural areas.
          </p>

          <button className="footer-btn">DONATE NOW ❤</button>
        </div>

        {/* CONTACT */}
        <div className="footer-col">
          <h3>CONTACTS</h3>

          <p className="icon-text">📍 NBT Nagar, Road No 12, Banjara Hills,<br />Hyderabad - 500034</p>
          <p className="icon-text">✉ connect@aikyavidya.org</p>
          <p className="icon-text">📞 +91 73868 98991</p>

          <div className="social-icons">
            <div>📷</div>
            <div>📘</div>
            <div>▶</div>
            <div>🐦</div>
          </div>
        </div>

        {/* QUICK LINKS */}
        <div className="footer-col">
          <h3>QUICK LINKS</h3>

          <p>Initiative – Food</p>
          <p>Initiative – Education</p>
          <p>Initiative – Values</p>
          <p>CSR Applicability</p>
          <p>CSR Partners</p>
          <p>Become a Volunteer</p>
          <p>Media Presence</p>
        </div>

        {/* TRUSTS */}
        <div className="footer-col">
          <h3>ASSOCIATED TRUSTS</h3>

          <p>Akshaya Patra</p>
          <p>Hare Krishna Charites</p>
          <p>Hare Krishna Movement</p>
        </div>

      </div>

      {/* BOTTOM */}
      <div className="footer-bottom">
        <div className="footer-left">
          <span>Terms & Conditions</span>
          <span>|</span>
          <span>Privacy Policy</span>
          <span>|</span>
          <span>Refund Policy</span>
        </div>

        <div className="footer-right">
          Copyright © 2023 | Aikya Vidya
        </div>
      </div>

      {/* SCROLL BUTTON */}
      <div className="scroll-top">↑</div>

    </footer>
  );
};

export default Footer;