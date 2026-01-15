import { FaRocket, FaMoneyBillWave, FaSmile, FaUserTie, FaIndustry,FaUser } from "react-icons/fa";
// import PartnerAward from "../assets/Partner Award.png"; // ✅ Make sure the image exists in this path

const features = [
  {
    icon: <FaRocket className="w-6 h-6 text-gray-800" />,
    title: "Certified Oracle NetSuite Solution Provider",
    description: "Official Oracle partnership ensuring best practices and proven methodologies.",
  },
  {
    icon: <FaMoneyBillWave className="w-6 h-6 text-gray-800" />,
    title: "100+ NetSuite Customization Projects Delivered",
    description: "Extensive experience in tailored NetSuite implementations across diverse industries.",
  },
  {
    icon: <FaSmile className="w-6 h-6 text-gray-800" />,
    title: "Onshore + Offshore Support",
    description: "Timezone flexibility with dedicated teams providing 24/7 support coverage.",
  },
  {
    icon: <FaUserTie className="w-6 h-6 text-gray-800" />,
    title: "Global Client Success Experience",
    description: "Proven track record serving enterprise clients across North America and Europe.",
  },
  {
    icon: <FaIndustry className="w-6 h-6 text-gray-800" />,
    title: "Dedicated Functional & Technical Consultants",
    description: "Expert consultants specializing in both business processes and technical implementation.",
  },
  {
    icon: <FaUser className="w-6 h-6 text-gray-800" />,
    title: "Cost-Effective Engagement Models",
    description: "Flexible pricing options including hourly, monthly, and project-based arrangements.",
  },
];


export default function WhyChooseAgsuite() {
  return (
    <section id="whychooseaguite" className="min-h-max bg-white">
      {/* Background gradients */}
      <div className="absolute top-0 inset-x-0 h-40 sm:h-56 md:h-64 flex items-start z-0"></div>

      <div className="relative mx-auto pt- sm:pt-15 pb-12 sm:pb-20 lg:max-w-7xl w-full px-4 sm:px-6 md:px-10 text-center space-y-8 sm:space-y-10">
        {/* Heading */}
        <h1 className="text-gray-900 mx-auto max-w-3xl font-medium text-2xl sm:text-3xl lg:text-4xl">
          Why Choose AGSuite Technologies ?
        </h1>
        <p className="text-gray-700 mx-auto max-w-2xl text-base sm:text-lg">
          Trusted by fast-growing companies, AGSuite delivers powerful, tailored NetSuite ERP implementations with measurable business results.
        </p>

        {/* Features */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 bg-gradient-to-tr from-pink-100 via-orange-100 to-purple-100 border border-gray-100 p-4 sm:p-6 rounded-2xl max-w-5xl mx-auto text-left divide-y-0 lg:divide-x divide-gray-300">
           
          {features.map((feature, index) => (
            <div key={index} className="flex items-start gap-4 sm:gap-6 px-2 py-4 sm:px-4 sm:py-6 bg-white/60 rounded-xl">
              <div className="w-10 flex flex-col items-center">
                <span className="p-3 rounded-xl flex w-max bg-white/80">
                  {feature.icon}
                </span>
              </div>
              <div className="flex-1 space-y-1">
                <h2 className="text-gray-900 font-semibold text-base sm:text-lg">
                  {feature.title}
                </h2>
                <p className="text-gray-700 text-xs sm:text-sm">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
