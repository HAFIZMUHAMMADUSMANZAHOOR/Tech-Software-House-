import React from "react";

const FAQSection = () => {
  return (
    <section className="py-20 bg-white text-gray-900" data-aos="fade-up">
      <div className="max-w-5xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center   text-[#082542]  mb-12">
          Frequently Asked <span className="">Questions</span>
        </h2>

        <div className="space-y-6">
          <details className="p-6 border border-gray-200 rounded-2xl shadow-sm hover:shadow-md transition">
            <summary className="font-semibold text-lg cursor-pointer">
              How can I enroll in a course?
            </summary>
            <p className="mt-3 text-gray-700">
              You can enroll by visiting our website’s “Courses” section and clicking the “Join Now” button. 
              Our team will guide you through the registration process.
            </p>
          </details>

          <details className="p-6 border border-gray-200 rounded-2xl shadow-sm hover:shadow-md transition">
            <summary className="font-semibold text-lg cursor-pointer">
              Are classes online or on-campus?
            </summary>
            <p className="mt-3 text-gray-700">
              We offer both online and on-campus classes, so you can choose whichever option suits you best.
            </p>
          </details>

          <details className="p-6 border border-gray-200 rounded-2xl shadow-sm hover:shadow-md transition">
            <summary className="font-semibold text-lg cursor-pointer">
              What payment methods do you accept?
            </summary>
            <p className="mt-3 text-gray-700">
              We accept payments through bank transfer, Easypaisa, JazzCash, and PayPal for international students.
            </p>
          </details>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
