// import Header from "./components/Header/Header";
// import PageHeader from "./components/PageHeader/PageHeader";
// import VolunteerContent from "./pages/Volunteer/VolunteerContent";
// import Footer from "./components/Footer/Footer";

// function App() {
//   return (
//     <>
//       <Header />
//       <PageHeader />
//       <VolunteerContent />
//       <Footer />
//     </>
//   );
// }

// export default App;






import { Routes, Route } from "react-router-dom";
import VolunteerPage from "./pages/Volunteer/VolunteerPage";
import ImpactPage from "./pages/Impact/ImpactPage";
import ContactPage from "./pages/Contact/ContactPage";
import DocumentsPage from "./pages/Documents/DocumentsPage";
import PhotoGalleryPage from "./pages/PhotoGallery/PhotoGalleryPage";
import VideoGalleryPage from "./pages/VideoGallery/VideoGalleryPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<VolunteerPage />} />
      <Route path="/volunteer" element={<VolunteerPage />} />
      <Route path="/impact" element={<ImpactPage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="/documents" element={<DocumentsPage />} />
      <Route path="/photo-gallery" element={<PhotoGalleryPage />} />
      <Route path="/video-gallery" element={<VideoGalleryPage />} />
    </Routes>
  );
}

export default App;