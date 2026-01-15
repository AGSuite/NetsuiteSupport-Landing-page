import { useState } from 'react';
import bg5 from "../assets/bg5.jpg"
const testimonials = [
  {
    logoUrl: '/logos/ngi-uk.png',
    text: `AGSuite solves all our problems regarding NetSuite Application. This has improved our overall business productivity and we are capable of assessing our NetSuite functions and problem-solving capacities.`,
    author: 'NGI UK, CEO',
  },
 
 
  {
    logoUrl: '/logos/coastal.png',
    text: `We went operational with Go Live on January 15. AGSuite helped streamline business operations and made our functioning more systematic.`,
    author: 'Coastal Group UK, Director',
  },
];

const Testimonials = () => {
  const [current, setCurrent] = useState(0);
  const len = testimonials.length;

  return (
    <section className="relative py-20  text-center "
    style={{ backgroundImage: `url(${bg5})`}}>
      <h2 className="text-4xl font-medium text-gray-100 mb-12">What Our Clients Say</h2>

      {/* Arrows */}
      <button
        onClick={() => setCurrent((current - 1 + len) % len)}
        className="absolute left-2 ml-10 top-1/2 transform -translate-y-1/2 text-8xl text-gray-100 hover:text-gray-100"
      >
        ‹
      </button>

      <button
        onClick={() => setCurrent((current + 1) % len)}
        className="absolute right-2 mr-10 top-1/2 transform -translate-y-1/2 text-8xl text-gray-100 hover:text-gray-100"
      >
        ›
      </button>

      {/* Testimonial Content */}
      <div className="max-w-3xl mx-auto px-4">
       
        <p className="text-lg text-gray-100  mb-4">{testimonials[current].text}</p>
        <p className="text-gray-200 font-medium">{testimonials[current].author}</p>

        {/* Dots */}
        <div className="flex justify-center mt-6 space-x-2">
          {testimonials.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrent(idx)}
              className={`h-2 w-2 rounded-full ${
                idx === current ? 'bg-gray-800' : 'bg-gray-400'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
