import Header from "../../components/Header/Header";
import PageHeader from "../../components/PageHeader/PageHeader5";
import PhotoGalleryContent from "./PhotoGalleryContent";
import Footer from "../../components/Footer/Footer";

const PhotoGalleryPage = () => {
  return (
    <>
      <Header />

      <PageHeader
        title="PhotoGallery"
        breadcrumb="Home > PhotoGallery"
      />
      <PhotoGalleryContent />

      <Footer />
    </>
  );
};

export default PhotoGalleryPage;