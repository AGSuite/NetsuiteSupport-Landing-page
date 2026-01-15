import { useEffect, useState } from "react";
import netsuitimg from "../assets/team.png";
import bluebg from "../assets/redbg1.png"

const BenefitsSection = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const section = document.getElementById("netsuiteplatform");
      if (section) {
        const top = section.getBoundingClientRect().top;
        setIsVisible(top < window.innerHeight - 100);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      id="ournetsuiteservices"
      className="relative py-20 px-6 sm:px-10 md:px-16 bg-gray-50 bg-no-repeat bg-center bg-cover"
      style={{
        backgroundImage: `url(${bluebg})`,
      }}
    >
      <h4 className="relative text-3xl font-bold text-center mb-12 text-gray-100 z-10">
       Our NetSuite Services Include
      </h4>

      <div className="relative flex flex-col md:flex-row items-start justify-between gap-10 z-10">
        {/* Left Image - Equal Width */}
        <div
          className={`w-full md:w-1/2 transition-all duration-1000 ease-out transform ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="h-96 md:h-[500px] w-full relative">
            <img
              src={netsuitimg}
              alt="NetSuite Services Team"
              className="w-full h-full object-cover rounded-lg shadow-lg transition-transform duration-1000 hover:scale-105"
            />
          </div>
        </div>

        {/* Right Content - Equal Width */}
        <div
          className={`w-full md:w-1/2 ml-17 transition-all duration-1000 ease-out transform ${
            isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10 "
          }`}
        >
          <div className="space-y-6 h-full flex flex-col justify-between">
            <div className="space-y-5">
              {/* 1. Ongoing NetSuite Support */}
              <div>
                <h5 className="text-lg font-bold text-gray-100 mb-2">1. Ongoing NetSuite Support</h5>
                <ul className="list-disc list-inside text-gray-200 space-y-1 ml-4 text-sm">
                  <li>Functional & technical troubleshooting</li>
                  <li>Day-to-day administrative help</li>
                  <li>User role & permission management</li>
                  <li>NetSuite best practices and workflow audits</li>
                </ul>
              </div>

              {/* 2. Customization Services */}
              <div>
                <h5 className="text-lg font-bold text-gray-100 mb-2">2. Customization Services</h5>
                <ul className="list-disc list-inside text-gray-200 space-y-1 ml-4 text-sm">
                  <li>SuiteScript & SuiteFlow automation</li>
                  <li>Custom module development</li>
                  <li>Tailored dashboards & reporting</li>
                  <li>Role-based workflow configuration</li>
                </ul>
              </div>

              {/* 3. System Integration */}
              <div>
                <h5 className="text-lg font-bold text-gray-100 mb-2">3. System Integration</h5>
                <ul className="list-disc list-inside text-gray-200 space-y-1 ml-4 text-sm">
                  <li>Connect with Shopify, Magento, Salesforce, HubSpot & more</li>
                  <li>API & middleware-based integrations</li>
                  <li>Data sync and automation</li>
                </ul>
              </div>

              {/* 4. Data Migration & Enhancement */}
              <div>
                <h5 className="text-lg font-bold text-gray-100 mb-2">4. Data Migration & Enhancement</h5>
                <ul className="list-disc list-inside text-gray-200 space-y-1 ml-4 text-sm">
                  <li>Master & transaction data clean-up</li>
                  <li>Historical data import & mapping</li>
                  <li>ERP health check & performance tuning</li>
                </ul>
              </div>
            </div>

            <div className="mt-6">
              {/* <p className="text-sm text-gray-100 mb-4">
                <strong>Professional Partnership:</strong> AGSuite delivers comprehensive NetSuite services ensuring your system evolves with your business needs.
              </p> */}
              
              {/* Buttons */}
              {/* <div className="flex flex-wrap gap-4">
                <a
                  href="#home"
                  className="px-6 py-3 bg-red-600 text-white font-semibold rounded-lg shadow-md transition-transform hover:scale-105"
                >
                  Book Free Consultation
                </a>
              </div> */}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
