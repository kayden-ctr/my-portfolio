import { RiReactjsLine } from "react-icons/ri"
import { TbBrandNextjs } from "react-icons/tb"
import { SiLaravel } from "react-icons/si"
import { FaNodeJs } from "react-icons/fa";
import { FaAws } from "react-icons/fa";
import { FaPython } from "react-icons/fa";
import { FaJava } from "react-icons/fa";
import { RiTailwindCssFill } from "react-icons/ri";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion"

const iconVariants = (duration) => ({
  initial: { y: -10 },
  animate: {
    y: [10, -10],
    transition: {
      duration: duration,
      ease: "linear",
      repeat: Infinity,
      repeatType: "reverse",
    }
  }
})

const Skills = () => {
  return (
    <div className="pb-24">
      <motion.h2
        whileInView={{ opacity: 1, y: 0 }}
        initial={{ opacity: 0, y: -100 }}
        transition={{ duration: 1.5 }}
        className="my-20 text-center text-4xl"
      >
        Technologies
      </motion.h2>
      <motion.div
        whileInView={{ opacity: 1, x: 0 }}
        initial={{ opacity: 0, x: -100 }}
        transition={{ duration: 1.5 }}
        className="flex flex-wrap items-center justify-center gap-4"
      >
        <motion.div
          variants={iconVariants(2.5)}
          initial="initial"
          animate="animate"
          className="p-4 border-2 border-neutral-800 rounded-2xl"
        >
          <RiReactjsLine className="text-7xl text-cyan-400" />
        </motion.div>

        <motion.div
          variants={iconVariants(3)}
          initial="initial"
          animate="animate"
          className="p-4 border-2 border-neutral-800 rounded-2xl"
        >
          <TbBrandNextjs className="text-7xl" />
        </motion.div>
        
        <motion.div
          variants={iconVariants(5)}
          initial="initial"
          animate="animate"
          className="p-4 border-2 border-neutral-800 rounded-2xl"
        >
          <SiLaravel className="text-7xl text-red-600" />
        </motion.div>
        
        <motion.div
          variants={iconVariants(2)}
          initial="initial"
          animate="animate"
          className="p-4 border-2 border-neutral-800 rounded-2xl"
        >
          <FaNodeJs className="text-7xl text-green-600" />
        </motion.div>
        
        <motion.div
          variants={iconVariants(6)}
          initial="initial"
          animate="animate"
          className="p-4 border-2 border-neutral-800 rounded-2xl"
        >
          <FaAws className="text-7xl text-orange-400" />
        </motion.div>
        
        <motion.div
          variants={iconVariants(4.5)}
          initial="initial"
          animate="animate"
          className="p-4 border-2 border-neutral-800 rounded-2xl"
        >
          <FaPython className="text-7xl text-blue-400" />
        </motion.div>
        
        <motion.div
          variants={iconVariants(3.5)}
          initial="initial"
          animate="animate"
          className="p-4 border-2 border-neutral-800 rounded-2xl"
        >
          <FaJava className="text-7xl text-yellow-400" />
        </motion.div>
        
        <motion.div
          variants={iconVariants(5.5)}
          initial="initial"
          animate="animate"
          className="p-4 border-2 border-neutral-800 rounded-2xl"
        >
          <RiTailwindCssFill className="text-7xl text-sky-400" />
        </motion.div>

      </motion.div>
    </div>
  )
}

export default Skills