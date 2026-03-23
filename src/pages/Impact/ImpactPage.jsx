import Header from "../../components/Header/Header";
import PageHeader from "../../components/PageHeader/PageHeader2";
import ImpactContent from "./ImpactContent";
import Footer from "../../components/Footer/Footer";

const ImpactPage = () => {
  return (
    <>
      <Header />

      <PageHeader
        title="Our Impact"
        breadcrumb="Home > Our Impact"
      />
      <ImpactContent />

      <Footer />
    </>
  );
};

export default ImpactPage;