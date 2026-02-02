import { motion } from "framer-motion";
import { fadeUp, fadeDown, scaleIn } from "../animations/variants";

export default function PracticeGallery() {
  return (
    <section
      id="practice"
      className="relative py-28 bg-[#efe6fb] overflow-hidden"
    >
      {/* TOP FLOATING SLAB */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="relative max-w-3xl mx-auto bg-white rounded-[44px] px-12 py-12 text-center z-10"
      >
        <h2 className="text-4xl font-semibold leading-tight mb-6">
          Gain balance, strength<br />and flexibility
        </h2>
        <a
          href="#"
          className="inline-block mt-2 bg-brand text-white px-10 py-4 rounded-full"
        >
          Begin now
        </a>
      </motion.div>

      {/* IMAGE STRIP */}
      <div className="relative max-w-7xl mx-auto px-6 mt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 items-start">
        
        {/* IMAGE 1 */}
        <motion.img
          variants={scaleIn}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          src="https://images.pexels.com/photos/4057534/pexels-photo-4057534.jpeg"
          className="rounded-[52px] h-[520px] object-cover"
        />

        {/* IMAGE 2 (OFFSET DOWN) */}
        <motion.img
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          src="https://images.pexels.com/photos/9225403/pexels-photo-9225403.jpeg"
          className="rounded-[52px] h-[420px] object-cover mt-16"
        />

        {/* IMAGE 3 (OFFSET UP) */}
        <motion.img
          variants={fadeDown}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          src="https://images.pexels.com/photos/8534445/pexels-photo-8534445.jpeg"
          className="rounded-[52px] h-[460px] object-cover -mt-10"
        />

        {/* IMAGE 4 */}
        <motion.img
          variants={scaleIn}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          src="https://images.pexels.com/photos/8391705/pexels-photo-8391705.jpeg"
          className="rounded-[52px] h-[520px] object-cover"
        />
      </div>

      {/* FOOTNOTE */}
      <p className="text-center text-sm text-gray-500 mt-16">
        Images used for editorial demonstration only
      </p>
    </section>
  );
}
