import {
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaPhoneAlt,
  FaMapMarkerAlt,
} from "react-icons/fa";

import poster from "../assets/poster.webp";

function Contact() {
  return (
    <div className="bg-gray-50">
      {/* Hero */}
      <section className="bg-gradient-to-r from-blue-400 to-yellow-300 py-20 text-white">
        <div className="mx-auto max-w-6xl px-6 text-center">
          <h1 className="text-5xl font-bold text-black">Contact Our Team</h1>

          <p className="mx-auto mt-6 max-w-3xl text-lg text-black">
            Have questions, suggestions, or feedback? We'd love to hear from
            you. Feel free to get in touch anytime.
          </p>
        </div>
      </section>

      {/* Contact Card */}
      <section className="mx-auto -mt-16 grid max-w-6xl gap-10 px-6 pb-20 lg:grid-cols-2">
        {/* Left */}
        <div className="rounded-3xl bg-white p-10 shadow-2xl">
          <h2 className="mb-8 text-3xl font-bold">Get In Touch</h2>

          <div className="space-y-8">
            <div className="flex items-center gap-5">
              <FaEnvelope className="text-3xl text-blue-600" />
              <div>
                <h3 className="font-semibold">Email</h3>
                <p className="text-gray-600">support@imagehub.com</p>
              </div>
            </div>

            <div className="flex items-center gap-5">
              <FaPhoneAlt className="text-3xl text-green-600" />
              <div>
                <h3 className="font-semibold">Phone</h3>
                <p className="text-gray-600">+91 98765 43210</p>
              </div>
            </div>

            <div className="flex items-center gap-5">
              <FaMapMarkerAlt className="text-3xl text-red-500" />
              <div>
                <h3 className="font-semibold">Address</h3>
                <p className="text-gray-600">Lucknow, Uttar Pradesh, India</p>
              </div>
            </div>

            <div className="flex gap-6 pt-4">
              <FaGithub className="cursor-pointer text-3xl transition hover:text-blue-600" />
              <FaLinkedin className="cursor-pointer text-3xl transition hover:text-blue-600" />
            </div>
          </div>
        </div>

        {/* Right */}
        <div className="overflow-hidden rounded-3xl shadow-2xl">
          <img
            src={poster}
            alt="Poster"
            className="h-full w-full object-cover"
          />
        </div>
      </section>
    </div>
  );
}

export default Contact;
