import Header from "../../components/Header/Header";
import PageHeader from "../../components/PageHeader/PageHeader";
import VolunteerContent from "./VolunteerContent";
import Footer from "../../components/Footer/Footer";

const VolunteerPage = () => {
  return (
    <>
      <Header />
      <PageHeader
        title="Become a Volunteer"
        breadcrumb="Home > Become a Volunteer"
      />
      <VolunteerContent />
      <Footer />
    </>
  );
};

export default VolunteerPage;