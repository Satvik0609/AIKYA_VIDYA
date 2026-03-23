// import React from "react";
// import "./ImpactContent.css";

// const ImpactContent = () => {
//   return (
//     <section className="impact-section">

//       {/* TITLE */}
//       <h2 className="impact-title">A Resonating Impact</h2>

//       {/* TOP CONTENT */}
//       <div className="impact-top">

//         {/* LEFT TEXT */}
//         <div className="impact-text">
//           <p>
//             <b>AIKYA VIDYA</b> is currently operational across 70 centres
//             nurturing 1600+ children. Farther away, the program has entered
//             the lives of Chenchu tribes of the Nallamalla forests and slums
//             of Hyderabad and many villages in Telangana and Andhra Pradesh.
//           </p>

//           <p>
//             Many underprivileged & tribal children from these areas have
//             benefited by attending these sessions. The outcomes have been
//             heartening and impels us to do more, giving a fillip to efforts.
//           </p>
//         </div>

//         {/* RIGHT COUNTERS */}
//         <div className="impact-counters">

//           <div className="counter-box">
//             <h1>70</h1>
//             <span>CENTERS</span>
//           </div>

//           <div className="counter-box">
//             <h1>1,600+</h1>
//             <span>CHILDREN</span>
//           </div>

//         </div>

//       </div>

//       {/* IMAGE SECTION */}
//       <div className="impact-image">
//         <img 
//           src="https://aikyavidya.org/new/wp-content/uploads/2024/02/ak2546.jpg" 
//           alt="impact"
//         />
//       </div>

//     </section>
//   );
// };

// export default ImpactContent;





// import React from "react";
// import "./ImpactContent.css";

// const ImpactContent = () => {
//   return (
//     <section className="impact-section">

//       {/* TITLE */}
//       <h2 className="impact-title">A Resonating Impact</h2>

//       {/* 3 COLUMN ROW */}
//       <div className="impact-row">

//         {/* LEFT TEXT */}
//         <div className="impact-col text">
//           <p>
//             <b>AIKYA VIDYA</b> is currently operational across 70 centres
//             nurturing 1600+ children. Farther away, the program has entered
//             the lives of Chenchu tribes of the Nallamalla forests and slums
//             of Hyderabad and many villages in Telangana and Andhra Pradesh.
//           </p>

//           <p>
//             Many underprivileged & tribal children from these areas have
//             benefited by attending these sessions. The outcomes have been
//             heartening and impels us to do more, giving a fillip to efforts.
//           </p>
//         </div>

//         {/* CENTER COUNTER */}
//         <div className="impact-col counter">
//           <h1>70</h1>
//           <span>CENTERS</span>
//         </div>

//         {/* RIGHT COUNTER */}
//         <div className="impact-col counter">
//           <h1>1,600+</h1>
//           <span>CHILDREN</span>
//         </div>

//       </div>

//       {/* IMAGE */}
//       <div className="impact-image">
//         <img
//           src="https://aikyavidya.org/new/wp-content/uploads/2024/02/ak2546.jpg"
//           alt="impact"
//         />
//       </div>

//     </section>
//   );
// };

// export default ImpactContent;




import React, { useEffect, useState } from "react";
import "./ImpactContent.css";

/* 🔥 COUNTER COMPONENT */
const Counter = ({ end, suffix = "" }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 2000;
    const increment = end / (duration / 16);

    const timer = setInterval(() => {
      start += increment;

      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [end]);

  return (
    <h1>
      {count.toLocaleString()}
      {suffix}
    </h1>
  );
};

const ImpactContent = () => {
  return (
    <section className="impact-section">

      {/* TITLE */}
      <h2 className="impact-title">A Resonating Impact</h2>

      {/* ROW */}
      <div className="impact-row">

        {/* LEFT TEXT */}
        <div className="impact-col text">
          <p>
            <b>AIKYA VIDYA</b> is currently operational across 70 centres
            nurturing 1600+ children. Farther away, the program has entered
            the lives of Chenchu tribes of the Nallamalla forests and slums
            of Hyderabad and many villages in Telangana and Andhra Pradesh.
          </p>

          <p>
            Many underprivileged & tribal children from these areas have
            benefited by attending these sessions. The outcomes have been
            heartening and impels us to do more, giving a fillip to efforts.
          </p>
        </div>

        {/* CENTER */}
        <div className="impact-col counter">
          <Counter end={70} />
          <span>CENTERS</span>
        </div>

        {/* RIGHT */}
        <div className="impact-col counter">
          <Counter end={1600} suffix="+" />
          <span>CHILDREN</span>
        </div>

      </div>

      {/* IMAGE */}
      <div className="impact-image">
        <img
          src="https://aikyavidya.org/new/wp-content/uploads/2024/02/ak2546.jpg"
          alt="impact"
        />
      </div>

    </section>
  );
};

export default ImpactContent;