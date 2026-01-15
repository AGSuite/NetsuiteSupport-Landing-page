import netsuiteimg1 from "../assets/lap.png";

const ContentSection = () => {
    return (
      <section className="py-24 bg-red-50">
        <div className="max-w-7xl mx-auto px-5 sm:px-10 md:px-12 lg:px-10 flex flex-col md:flex-row gap-16 py-10 rounded-2xl bg-red-50">
          
          {/* Left Side Image */}
          <div className="flex md:flex-1">
            <img
              src={netsuiteimg1}
              alt="NetSuite Reimplementation"
              width={1300}
              className="w-full md:h-100 object-cover rounded-lg"
            />
          </div>
  
          {/* Right Side Content */}
          <div className="md:w-1/2 space-y-10 text-gray-700">
            <h1 className="text-gray-900 font-semibold text-2xl sm:text-3xl md:text-4xl mt-10">
            We Deliver Where Others Fall Short
            </h1>
           
  
            <ul className="space-y-4">
              <li className="flex items-center gap-x-4">
                <span className="w-5 h-5 text-sm flex items-center justify-center rounded-full bg-red-700 text-white">✓</span>
                 Experts in NetSuite reimplementation from India with seamless global alignment.
                </li>
              <li className="flex items-center gap-x-4">
                <span className="w-5 h-5 text-sm flex items-center justify-center rounded-full bg-red-700 text-white">✓</span>
                 Affordable solutions without sacrificing quality.
                </li>
              <li className="flex items-center gap-x-4">
                <span className="w-5 h-5 text-sm flex items-center justify-center rounded-full bg-red-700 text-white">✓</span>
                Tangible business results — beyond just ERP “implementation”.              </li>
            </ul>
  
            <div className="flex">
              <a
                href="#"
                className="px-5 h-11 flex items-center bg-red-600 rounded-lg text-white hover:bg-red-700 transition"
              >
                Get In Touch
              </a>
            </div>
          </div>
        </div>
      </section>
    )
  }
  
  export default ContentSection
  