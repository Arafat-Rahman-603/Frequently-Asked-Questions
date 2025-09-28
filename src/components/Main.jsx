import React from "react";

export default function Main() {
  return (
    <div className="md:px-15 w-full px-2 flex items-center justify-center">
    <section className="bg-blue-600 rounded-2xl mb-5 text-white py-16 px-6">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-4">Get in Touch</h2>
        <p className="mb-6 text-[.9rem]">
        Contact us now to enquire our plumbing services, whether you have a commercial project that requires support, or a domestic plumbing task that needs the attention of a trusted professional.
        </p>
        <a
          href="#"
          className="bg-white pt-2 text-blue-600 text-[1rem] px-6 py-3 rounded-lg font-semibold shadow hover:bg-gray-100 transition"
        >
          Book a Professional Plumber  ➜
        </a>
      </div>
    </section>
    </div>
  );
}
