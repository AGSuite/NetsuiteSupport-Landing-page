import netsuiteimg1 from "../assets/netsuiteimg1.webp";
import { motion } from "framer-motion";
import { useRef } from "react";
import { useInView } from "framer-motion";
import bg4 from "../assets/bg4.webp"

const BusinessGrowsSection = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  return (
    <section
      ref={sectionRef}
      id="zohooneapplications"
      className=" px-4 not-visited: text-white text-center relative bg-no-repeat bg-center bg-origin-content bg-cover"
      style={{ backgroundImage: `url(${bg4})` }}
    >
      <div className="max-w-5xl mx-auto flex flex-col items-center">
        {/* NetSuite Image */}
        <div className="relative w-full max-w-4xl mb-8 mt-5">
          <motion.img
            src={netsuiteimg1}
            alt="NetSuite ERP & CRM Implementation"
            title="NetSuite ERP & CRM Implementation"
            className="w-full mt-20 object-contain rounded-2xl"
            style={{ marginTop: "px" }}
            initial={{ y: 60, opacity: 0 }}
            animate={isInView ? { y: 0, opacity: 1 } : {}}
            transition={{ duration: 0.8, ease: "easeOut" }}
          />
        </div>

        {/* Headline and description */}
        <h2
  className="text-3xl sm:text-5xl font-semibold mb-8 mt-10 
  bg-gradient-to-r from-purple-300 via-red-300 to-yellow-400 
  bg-clip-text text-transparent 
  [text-shadow:_0_2px_40px_rgba(236,72,153,0.8)]"
>
Unlock Your ERP Potential with a Free Audit
</h2>



        <p className="text-md sm:text-md max-w-2xl mb-1">
        We’ll help you identify weaknesses, streamline processes, and design an ERP system that drives sustainable growth worldwide.</p>        <a
          href="#home"
          className="bg-white text-blue-700 px-7 py-3 my-8 rounded-lg font-semibold hover:bg-blue-100 transition"
        >
          Get Free Consultation Now
        </a>
      </div>
    </section>
  );
};

export default BusinessGrowsSection;
