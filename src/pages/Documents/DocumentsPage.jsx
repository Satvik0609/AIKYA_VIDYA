import Header from "../../components/Header/Header";
import PageHeader from "../../components/PageHeader/PageHeader4";
import DocumentsContent from "./DocumentsContent";
import Footer from "../../components/Footer/Footer";

const DocumentsPage = () => {
  return (
    <>
      <Header />

      <PageHeader
        title="Documents & Downloads"
        breadcrumb="Home > Documents & Downloads"
      />
      <DocumentsContent />

      <Footer />
    </>
  );
};

export default DocumentsPage;