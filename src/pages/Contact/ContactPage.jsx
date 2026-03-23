import Header from "../../components/Header/Header";
import PageHeader from "../../components/PageHeader/PageHeader3";
import ContactContent from "./ContactContent";
import Footer from "../../components/Footer/Footer";

const ContactPage = () => {
  return (
    <>
      <Header />

      <PageHeader
        title="Contact"
        breadcrumb="Home > Contact"
      />
      <ContactContent />

      <Footer />
    </>
  );
};

export default ContactPage;