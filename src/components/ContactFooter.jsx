import { motion } from "framer-motion";
import { fadeUp, fadeLeft } from "../animations/variants";

export default function ContactFooter() {
  return (
    <section
      id="contact"
      className="relative py-32 bg-[#f5f1fb] overflow-hidden"
    >
      {/* BACKGROUND SHAPE */}
      <div className="absolute -right-32 -top-20 w-[360px] h-[360px] bg-slab1 rounded-full z-0" />

      <div className="relative max-w-6xl mx-auto px-6 grid lg:grid-cols-[1fr_1.1fr] gap-16 items-center">
        
        {/* IMAGE */}
        <motion.img
          variants={fadeLeft}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          src="https://images.pexels.com/photos/5000454/pexels-photo-5000454.jpeg"
          alt="Yoga calm"
          className="rounded-[48px] h-[420px] w-full object-cover"
        />

        {/* FORM */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="bg-white rounded-[32px] p-10"
        >
          <h3 className="text-2xl font-semibold mb-6">
            Get in touch
          </h3>

          <form className="space-y-5">
            <input
              type="text"
              placeholder="Your name"
              className="w-full border-b border-gray-300 py-2 focus:outline-none"
            />
            <input
              type="email"
              placeholder="Your email"
              className="w-full border-b border-gray-300 py-2 focus:outline-none"
            />
            <textarea
              rows="3"
              placeholder="Message"
              className="w-full border-b border-gray-300 py-2 focus:outline-none resize-none"
            />

            <button
              type="submit"
              className="mt-4 inline-block bg-brand text-white px-8 py-3 rounded-full"
            >
              Send message
            </button>
          </form>
        </motion.div>
      </div>

      {/* FOOTER */}
      <div className="mt-28 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} Mind & Body Studio · All rights reserved
      </div>
    </section>
  );
}
