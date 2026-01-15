import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown, ChevronUp } from "lucide-react"; // Icons for expand/collapse
import patternBg from "../assets/pattern.png";

const faqData = [
  {
    question: "Do I need to be an AGSuite customer to use these services?",
    answer:
      "No. We work with all NetSuite users — even if we didn’t implement your ERP.",
  },
  {
    question: "Do you offer NetSuite support in US/UK timezones?",
    answer:
      "Yes. We have dedicated teams supporting clients in North America and Europe..",
  }
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" 
      className="relative py-16 px-4"
      style={{ backgroundImage: `url(${patternBg})`, backgroundRepeat: 'no-repeat', backgroundSize: 'cover', backgroundPosition: 'center' }}
    >
      <div className="absolute inset-0 bg-white/30"/>
      <div className="relative max-w-3xl mx-auto">
        <h2 className="text-4xl font-medium text-center text-transparent bg-clip-text bg-gradient-to-r from-gray-800 to-gray-900 mb-10">
          Frequently Asked Oracle Netsuite Questions
        </h2>
        <div className="space-y-4">
          {faqData.map((item, index) => (
            <div key={index} className="border-b border-gray-300 bg-white/90 rounded-lg shadow-sm">
              <button
                className="w-full flex justify-between items-center py-4 px-6 text-lg font-semibold text-left"
                onClick={() => toggleFAQ(index)}
              >
                <span>{item.question}</span>
                {openIndex === index ? (
                  <ChevronUp size={24} />
                ) : (
                  <ChevronDown size={24} />
                )}
              </button>
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{
                  height: openIndex === index ? "auto" : 0,
                  opacity: openIndex === index ? 1 : 0,
                }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="overflow-hidden text-gray-600"
              >
                <p className="py-2 px-6">{item.answer}</p>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
