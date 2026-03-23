// import React from "react";
// import "./Header.css";
// import { NavLink } from "react-router-dom";

// export default function Header() {
//   return (
//     <header className="header">

//       {/* Top Bar */}
//       <div className="topbar">
//         <div className="container">
//           <div className="left">
//             An Initiative of Hare Krishna Movement
//           </div>

//           <div className="right">
//             <span>connect@aikyavidya.org</span>
//             <span>+91 73868 98991</span>

//             <div className="socials">
//               <i className="fab fa-instagram"></i>
//               <i className="fab fa-facebook-f"></i>
//               <i className="fab fa-youtube"></i>
//               <i className="fab fa-twitter"></i>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Main Navbar */}
//       <div className="navbar">
//         <div className="container">

//           {/* Logo */}
//           <div className="logo">
//             <div className="logo-box">LOGO</div>
//           </div>

//           {/* Menu */}
//           <nav className="menu">
//             <ul>
//   <li>
//     <NavLink 
//       to="/" 
//       end 
//       className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
//     >
//       Home
//     </NavLink>
//   </li>

//   <li>
//     <NavLink to="#" className="nav-link">About Us</NavLink>
//   </li>

//   <li>
//     <NavLink to="#" className="nav-link">Initiatives</NavLink>
//   </li>

//   <li>
//     <NavLink 
//       to="/impact" 
//       className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
//     >
//       Our Impact
//     </NavLink>
//   </li>

//   <li>
//     <NavLink to="#" className="nav-link">Media</NavLink>
//   </li>

//   <li>
//     <NavLink 
//       to="/volunteer" 
//       className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
//     >
//       Become a Volunteer
//     </NavLink>
//   </li>

//   <li>
//     <NavLink to="#" className="nav-link">Gallery</NavLink>
//   </li>

//   <li>
//     <NavLink to="#" className="nav-link">Contact</NavLink>
//   </li>
// </ul>
//           </nav>

//           {/* Button */}
//           <div className="donate-btn">
//             DONATE NOW ❤
//           </div>

//         </div>
//       </div>

//     </header>
//   );
// }






import React from "react";
import "./Header.css";
import { NavLink } from "react-router-dom";

export default function Header() {
  return (
    <header className="header">

      {/* Top Bar */}
      <div className="topbar">
        <div className="container">
          <div className="left">
            An Initiative of Hare Krishna Movement
          </div>

          <div className="right">
            <span>connect@aikyavidya.org</span>
            <span>+91 73868 98991</span>

            <div className="socials">
              <i className="fab fa-instagram"></i>
              <i className="fab fa-facebook-f"></i>
              <i className="fab fa-youtube"></i>
              <i className="fab fa-twitter"></i>
            </div>
          </div>
        </div>
      </div>

      {/* Navbar */}
      <div className="navbar">
        <div className="container">

          {/* Logo */}
          <div className="logo">
            <div className="logo-box">LOGO</div>
          </div>

          {/* Menu */}
          <nav className="menu">
            <ul>
              <li>
                <NavLink 
                  to="/home" 
                  end 
                  className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
                >
                  Home
                </NavLink>
              </li>

              <li>
                <NavLink 
                  to="/aboutus" 
                  className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
                >
                  About Us
                </NavLink>
              </li>

              <li>
                <NavLink 
                  to="/initiatives" 
                  className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
                >
                  Initiatives
                </NavLink>
              </li>

              <li>
                <NavLink 
                  to="/impact" 
                  className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
                >
                  Our Impact
                </NavLink>
              </li>

              <li>
                <NavLink 
                  to="/media" 
                  className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
                >
                  Media
                </NavLink>
              </li>

              <li>
                <NavLink 
                  to="/volunteer" 
                  className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
                >
                  Become a Volunteer
                </NavLink>
              </li>

              {/* <li>
                <NavLink 
                  to="/gallery" 
                  className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
                >
                  Gallery
                </NavLink>
              </li> */}


              <li className="dropdown">
  <span className="nav-link">
    Gallery <span className="arrow">▾</span>
  </span>

  <ul className="dropdown-menu">
    <li>
      <NavLink 
        to="/photo-gallery" 
        className={({ isActive }) => isActive ? "dropdown-link active" : "dropdown-link"}
      >
        Photo Gallery
      </NavLink>
    </li>

    <li>
      <NavLink 
        to="/video-gallery" 
        className={({ isActive }) => isActive ? "dropdown-link active" : "dropdown-link"}
      >
        Video Gallery
      </NavLink>
    </li>
  </ul>
</li>

              {/* <li>
                <NavLink 
                  to="/contact" 
                  className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
                >
                  Contact
                </NavLink>
              </li> */}


              <li className="nav-item dropdown">
  
  {/* CLICKABLE CONTACT */}
  <NavLink 
    to="/contact" 
    className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
  >
    Contact <span className="arrow">▾</span>
  </NavLink>

  {/* DROPDOWN (ONLY ONE ITEM) */}
  <ul className="dropdown-menu">
    <li>
      <NavLink 
        to="/documents" 
        className="dropdown-link"
      >
        Documents & Downloads
      </NavLink>
    </li>
  </ul>

</li>
            </ul>
          </nav>

          {/* Button */}
          <div className="donate-btn">
            DONATE NOW ❤
          </div>

        </div>
      </div>

    </header>
  );
}