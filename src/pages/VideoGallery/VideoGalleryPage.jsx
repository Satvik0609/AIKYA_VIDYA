import Header from "../../components/Header/Header";
import PageHeader from "../../components/PageHeader/PageHeader6";
import VideoGalleryContent from "./VideoGalleryContent";
import Footer from "../../components/Footer/Footer";

const VideoGalleryPage = () => {
  return (
    <>
      <Header />

      <PageHeader
        title="VideoGallery"
        breadcrumb="Home > VideoGallery"
      />
      <VideoGalleryContent />

      <Footer />
    </>
  );
};

export default VideoGalleryPage;