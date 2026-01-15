// import { useEffect, useState } from "react";
// import bluebg from "../assets/redbg1.png"

// const BenefitsSection = () => {
//   const [isVisible, setIsVisible] = useState(false);

//   useEffect(() => {
//     const handleScroll = () => {
//       const section = document.getElementById("netsuiteplatform");
//       if (section) {
//         const top = section.getBoundingClientRect().top;
//         setIsVisible(top < window.innerHeight - 100);
//       }
//     };

//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   const services = [
//     {
//       title: "Ongoing NetSuite Support",
//       items: [
//         "Functional & technical troubleshooting",
//         "Day-to-day administrative help",
//         "User role & permission management",
//         "NetSuite best practices and workflow audits"
//       ]
//     },
//     {
//       title: "Customization Services",
//       items: [
//         "SuiteScript & SuiteFlow automation",
//         "Custom module development",
//         "Tailored dashboards & reporting",
//         "Role-based workflow configuration"
//       ]
//     },
//     {
//       title: "System Integration",
//       items: [
//         "Connect with Shopify, Magento, Salesforce, HubSpot & more",
//         "API & middleware-based integrations",
//         "Data sync and automation"
//       ]
//     },
//     {
//       title: "Data Migration & Enhancement",
//       items: [
//         "Master & transaction data clean-up",
//         "Historical data import & mapping",
//         "ERP health check & performance tuning"
//       ]
//     }
//   ];

//   return (
//     <section
//       id="netsuiteplatform"
//       className="relative py-20 px-6 sm:px-10 md:px-16 bg-gray-50 bg-no-repeat bg-center bg-cover"
//       style={{
//         backgroundImage: `url(${bluebg})`,
//       }}
//     >
//       <h4 className="relative text-3xl font-bold text-center mb-12 text-gray-100 z-10">
//         Our NetSuite Services Include
//       </h4>

//       <div className="relative z-10 max-w-6xl mx-auto">
//         <div 
//           className={`grid grid-cols-1 md:grid-cols-2 gap-8 transition-all duration-1000 ease-out transform ${
//             isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
//           }`}
//         >
//           {services.map((service, index) => (
//             <div 
//               key={index}
//               className="bg-white/10 backdrop-blur-sm rounded-lg p-6 shadow-lg border border-white/20 hover:bg-white/15 transition-all duration-300 hover:scale-105"
//             >
//               <h5 className="text-xl font-bold text-gray-100 mb-4">
//                 {index + 1}. {service.title}
//               </h5>
//               <ul className="space-y-2">
//                 {service.items.map((item, itemIndex) => (
//                   <li 
//                     key={itemIndex}
//                     className="text-gray-200 text-sm flex items-start"
//                   >
//                     <span className="text-red-400 mr-2 mt-1">•</span>
//                     <span>{item}</span>
//                   </li>
//                 ))}
//               </ul>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default BenefitsSection;

import { useEffect, useState } from "react";
import bluebg from "../assets/redbg1.png";
// Import your card background images
import supportImg from "../assets/support.jpg"; // Add your image path
import customizationImg from "../assets/customiztion.jpg"; // Add your image path
import integrationImg from "../assets/module.png"; // Add your image path
import migrationImg from "../assets/software.jpg"; // Add your image path

const BenefitsSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredCard, setHoveredCard] = useState(null);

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

  const services = [
    {
      title: "Ongoing NetSuite Support",
      bgImage: supportImg,
      items: [
        "Functional & technical troubleshooting",
        "Day-to-day administrative help",
        "User role & permission management",
        "NetSuite best practices and workflow audits"
      ]
    },
    {
      title: "Customization Services",
      bgImage: customizationImg,
      items: [
        "SuiteScript & SuiteFlow automation",
        "Custom module development",
        "Tailored dashboards & reporting",
        "Role-based workflow configuration"
      ]
    },
    {
      title: "System Integration",
      bgImage: integrationImg,
      items: [
        "Connect with Shopify, Magento, Salesforce, HubSpot & more",
        "API & middleware-based integrations",
        "Data sync and automation"
      ]
    },
    {
      title: "Data Migration & Enhancement",
      bgImage: migrationImg,
      items: [
        "Master & transaction data clean-up",
        "Historical data import & mapping",
        "ERP health check & performance tuning"
      ]
    }
  ];

  return (
    <section
      id="netsuiteplatform"
      className="relative py-20 px-6 sm:px-10 md:px-16 bg-gray-50 bg-no-repeat bg-center bg-cover overflow-hidden"
      style={{
        backgroundImage: `url(${bluebg})`,
      }}
    >
      <h4 className="relative text-4xl font-medium text-center mb-12 text-gray-100 z-10">
        Our NetSuite Services Include
      </h4>

      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="relative">
          {/* Cards Grid */}
          <div 
            className={`grid grid-cols-1 md:grid-cols-2 gap-8 transition-all duration-1000 ease-out transform ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            {services.map((service, index) => (
              <div 
                key={index}
                className="relative h-64 rounded-lg overflow-hidden shadow-lg cursor-pointer group transform-gpu transition-all duration-300 hover:scale-105"
                style={{
                  backgroundImage: `url(${service.bgImage})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                }}
                onMouseEnter={() => setHoveredCard(index)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                {/* Single animated overlay */}
                <div className={`absolute inset-0 transform-gpu transition-all duration-1000 ease-in-out ${
                  hoveredCard === index 
                    ? 'translate-x-0 bg-white/100' 
                    : '-translate-x-full bg-transparent'
                }`}>
                  {/* Content that changes based on hover state */}
                  {hoveredCard === index ? (
                    // Hover content - Module information
                    <div className="h-full flex flex-col justify-center p-6 text-white">
                      <h5 className="text-xl font-bold mb-4 text-red-400 border-b border-red-500 pb-2">
                        {service.title}
                      </h5>
                      <ul className="space-y-3">
                        {service.items.map((item, itemIndex) => (
                          <li 
                            key={itemIndex}
                            className="text-gray-900 text-sm flex items-start leading-relaxed"
                          >
                            <span className="text-red-400 mr-3 mt-1 font-bold">•</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
                </div>

                {/* Default title - Always visible when not hovered */}
                <div className={`absolute inset-0 transition-opacity duration-300 ${
                  hoveredCard === index ? 'opacity-0 pointer-events-none' : 'opacity-100'
                }`}>
                  <div className="h-full flex flex-col justify-end p-6">
                    <div className="bg-white/70 backdrop-blur-sm rounded-lg p-4 border border-white/30">
                      <h5 className="text-xl font-bold text- mb-2 drop-shadow-lg">
                        {index + 1}. {service.title}
                      </h5>
                      <div className="w-12 h-1 bg-red-500"></div>
                    </div>
                  </div>
                </div>

                {/* Hover indicator */}
               
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;