import { motion } from "framer-motion";
import { fadeUp, fadeLeft, scaleIn } from "../animations/variants";

export default function Hero() {
  return (
    <section id="hero" className="relative pt-40 pb-32 bg-white overflow-hidden">
      {/* BACKGROUND BLOBS */}
      <div className="absolute -top-24 -left-24 w-80 h-80 bg-slab1 rounded-full z-0" />
      <div className="absolute top-40 -right-32 w-96 h-96 bg-slab2 rounded-full z-0" />

      <div className="relative max-w-7xl mx-auto px-6 grid lg:grid-cols-[1.1fr_0.9fr] gap-12 items-center">
        {/* IMAGE */}
        <motion.img
          variants={scaleIn}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          src="https://media.istockphoto.com/id/1292399474/photo/woman-meditating-at-park.jpg?s=2048x2048&w=is&k=20&c=rZXreh2Tzx5nuvmfe2IOCNg6LieUsNNosA58ZmRo2Ik="
          className="rounded-[48px] object-cover h-[520px] w-full"
        />

        {/* TEXT BLOCK */}
        <motion.div
          variants={fadeLeft}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="bg-white rounded-[32px] p-10 relative"
        >
          <h1 className="text-4xl font-semibold leading-tight mb-6">
            Work your body<br />and your mind
          </h1>
          <p className="text-gray-600 mb-8">
            Discover balance, strength and calm through guided movement and breath.
          </p>
          <motion.a
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            href="#"
            className="inline-block bg-brand text-white px-8 py-4 rounded-full"
          >
            Choose a membership
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
