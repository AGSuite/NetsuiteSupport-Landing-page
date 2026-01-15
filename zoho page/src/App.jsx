import { BrowserRouter as Router, Routes, Route,  } from "react-router-dom";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
// import FeaturesSection from "./components/FeaturesSection";
// import BenefitsSection from "./components/BenifitsSection";
// import TestimonialsSection from "./components/TestimonialsSection";
import Testimonials from "./components/Testimonials";
// import PricingSection from "./components/PricingSection";
// import FormSection from "./components/FormSection";
import Footer from "./components/Footer";
// import StatsSection from "./components/StatsSection";
// import HeadingBarComponent from "./components/HeadingBarComponent";
// import MobileCRMComponent from "./components/MobileCRMComponent";
// import Clients from "./components/Clients";
import ZohoChatbot from "./components/ZohoChatbot";
// import Icons from "./components/Icons";
import FAQ from "./components/FAQ";
import BusinessGrowsSection from "./components/BusinessGrowsSection";
// import NetSuiteinfo from "./components/NetSuiteinfo";
// import InfoSlider from "./components/InfoSlider";
// import Services from "./components/Services";
// import IndustryAcumenSection from "./components/IndustryAcumenSection";
import ThankYou from "./components/thankyou";
// import CtaSection from "./components/CtaSection";
// import SuiteApp from "./components/SuiteApp";
import MetricsSection from "./components/MetricsSection";
// import HeroSection2 from "./components/Herosection2";
// import Features from "./components/Features";
import BenefitsSection1 from "./components/BenifitsSection1";
// import WhyLoveNetSuite from "./components/WhyLoveNetsuite";
// import IndustryAcumen from "./components/IndustryAcumen";
import WhyChooseAgsuite from "./components/WhyChooseAgsuite ";
import Cases from './components/Cases'
// import DualSection from "./components/DualSection";
// import ProductKnowledgeSection from "./components/ProductKnowledgeSection";
import Fix from "./components/fix";

function HomePage() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <MetricsSection/>

      <ZohoChatbot />
      <BenefitsSection1/>
      {/* <Icons /> */}
      {/* <HeroSection2/> */}
      {/* <HeadingBarComponent /> */}
      {/* <SuiteApp/> */}
      {/* <WhyLoveNetSuite/> */}

      {/* <FeaturesSection /> */}
      {/* <ProductKnowledgeSection/> */}
      {/* <MobileCRMComponent /> */}
      {/* <StatsSection /> */}
      {/* <Features/> */}
      {/* <DualSection/> */}
    
      {/* <Services /> */}
      <Cases/>
      {/* <IndustryAcumen/> */}
      <Fix/>

      <WhyChooseAgsuite/>
      <BusinessGrowsSection />

      {/* <Clients /> */}

      {/* <Testimonials/> */}

      {/* <CtaSection/> */}
     
      {/* <IndustryAcumenSection /> */}
      {/* <InfoSlider /> */}
      {/* <NetSuiteinfo /> */}
      <Testimonials/>

      {/* <TestimonialsSection /> */}
      {/* <PricingSection /> */}
      <FAQ />
      {/* <FormSection /> */}
      <Footer />
    </>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/thank-you" element={<ThankYou />} />
      </Routes>
    </Router>
  );
}

export default App;
