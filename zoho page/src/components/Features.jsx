import PropTypes from 'prop-types';
import { MdDashboard } from "react-icons/md";
import { FaChartLine,  FaCheckCircle, FaCog,FaCogs } from "react-icons/fa";
import officeimg2 from "../assets/meeting.jpg";

// FeatureItem component with left-aligned description list and prop validation
const FeatureItem = ({ title, description, icon, iconColor }) => {
  const IconComponent = icon;
  return (
    <div className="p-4 bg-white border border-gray-100 rounded-2xl h-56 flex flex-col justify-between items-center shadow-lg hover:shadow-2xl transition-all duration-700 transform hover:scale-105">
      <IconComponent size={32} className={iconColor} />
      <h1 className="text-lg font-semibold capitalize text-gray-900">{title}</h1>
      <ul className="text-md text-gray-700 mt-2 text-left my-2 space-y-1 w-full">
        {description.map((point, idx) => (
          <li key={idx} className="flex items-center gap-2 justify-start">
            <FaCheckCircle className="text-green-500" />
            <span>{point}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

FeatureItem.propTypes = {
  title: PropTypes.string.isRequired,
  description: PropTypes.arrayOf(PropTypes.string).isRequired,
  icon: PropTypes.elementType.isRequired,  // React component prop
  iconColor: PropTypes.string.isRequired,
};

const features = [
  {
    id: 1,
    title: "Ongoing NetSuite Support",
    description: [
      "	Functional & technical troubleshooting",
      "Day-to-day administrative help",
      "NetSuite best practices, workflow audits",
      "User role & permission management",
    ],
    icon: MdDashboard,
    iconColor: "text-sky-600",
    color: "bg-sky-600",
  },
  {
    id: 2,
    title: "Customization Services",
    description: [
      "SuiteScript & SuiteFlow automation",
      	"Custom module development",
      "Tailored dashboards & reporting",
      "Role-based workflow configuration"
      
    ],
    icon: FaCog,
    iconColor: "text-indigo-600",
    color: "bg-indigo-600",
  },
 
  
  {
    id: 3,
    title: "System Integration",
    description: [
      "Connect NetSuite with Shopify, Magento,",
      "Salesforce, Payment Gateways, and more",
      "API & middleware-based integrations",
      "Data sync and automation"

    ],
    icon: FaCogs,
    iconColor: "text-rose-600",
    color: "bg-rose-600",
  },
  {
    id: 4,
    title: "Data Migration & Enhancement",
    description: [
     "Master & transaction data clean-up",
	"Historical data import",
"Entity relationship mapping",
"ERP health check & performance tuning"

    ],
    icon: FaChartLine,
    iconColor: "text-emerald-600",
    color: "bg-emerald-600",
  }
];

const Features = () => {
  return (
    <section id="whychooseagsuite" className="py-8 bg-cover">
      <div className="max-w-7xl mx-auto px-5 sm:px-10 md:px-12 lg:px-5">
        <h2 className="text-3xl font-bold mb-10 text-center bg-gradient-to-r from-black via-black to-black bg-clip-text text-transparent">
         Our NetSuite Services Include       </h2>
        <div className="flex flex-col lg:flex-row lg:items-center gap-8 lg:gap-10 xl:gap-14">
          {/* Feature grid */}
          <div className="lg:w-[55%] xl:w-3/5 grid sm:grid-cols-2 gap-8">
            {features.map((feature) => (
              <FeatureItem key={feature.id} {...feature} />
            ))}
          </div>
          {/* Text content */}
          <div className="flex-1 py-10 lg:py-8 space-x-6 max-w-2xl">
            <div className="relative flex justify-center items-center ">
              <span className="absolute top-0 right-0 translate-x-1/3 -translate-y-1/3 w-40 h-26 rounded-full bg-gradient-to-tr from-orange-300 via-red-200 to-red-400 blur-2xl opacity-70 z-0" />
              <img
                src={officeimg2}
                alt="Oracle Netsuite"
                className="mb-15  mx-auto relative z-10"
              />
            </div>
            <h2 className="text-4xl font-bold text-gray-900">
              Ready to Transform Your Business?
            </h2>
            {/* <p className="text-gray-700 text-lg">
              Join thousands of businesses that have streamlined their operations with Oracle Netsuite.
            </p> */}
            <div className="flex mt-5">
              <a
                href="#"
                className="bg-red-500 text-white text-xl rounded-full px-6 font-bold h-12 flex w-max items-center"
              >
                Try it now
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
