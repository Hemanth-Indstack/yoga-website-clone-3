import { motion } from "framer-motion";
import { fadeUp, fadeRight, scaleIn } from "../animations/variants";

export default function MindBody() {
  return (
    <section
      id="mindbody"
      className="relative py-40 bg-white overflow-hidden"
    >
      {/* BACKGROUND SHAPE */}
      <div className="absolute -left-32 top-24 w-[420px] h-[420px] bg-slab2 rounded-full z-0" />

      <div className="relative max-w-7xl mx-auto px-6 grid lg:grid-cols-[0.9fr_1.1fr] gap-16 items-center">
        
        {/* IMAGE BLOCK */}
        <motion.div
          variants={scaleIn}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="relative z-10"
        >
          <img
            src="https://wallpaperbat.com/img/383466-wallpaper-of-sport-mood-ponytail-woman-yoga-background-hd-image.jpg"
            alt="Yoga practice"
            className="w-full h-[560px] object-cover rounded-[52px]"
          />
        </motion.div>

        {/* TEXT SLAB */}
        <motion.div
          variants={fadeRight}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="relative z-20 bg-white rounded-[36px] p-12 lg:-ml-32"
        >
          <span className="uppercase tracking-widest text-sm text-gray-400 block mb-4">
            Mind & Body
          </span>

          <h2 className="text-4xl font-semibold leading-tight mb-6">
            Build strength,<br />
            flexibility & calm
          </h2>

          <p className="text-gray-600 leading-relaxed mb-8">
            Our yoga and pilates programs are designed to reconnect movement
            with breath. Each session balances physical effort with mental
            focus, helping you feel stronger, lighter, and more centered.
          </p>

          <motion.a
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            href="#"
            className="inline-block border-b-2 border-brand text-brand pb-1"
          >
            Explore the experience
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
