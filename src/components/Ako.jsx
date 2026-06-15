import profilePic from "../assets/ako.jpg"
import { AKO } from "../constants"
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion"

const containerVariants = {
  hidden: { opacity: 0, x: -100 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.5,
      staggerChildren: 0.5,
    }
  }
}

const childVariants = {
  hidden: { opacity: 0, x: -100 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.5 }}
}
const Ako = () => {
  return (
    <div className="pb-4 lg:mb-36">
      <div className="flex flex-wrap lg:flex-row-reverse">
        {/* === IMAGE SECTION === */}
        <div className="w-full lg:w-1/2">
          <div className="flex justify-center lg:p-8">
            <motion.img
              src={profilePic}
              alt="Ravi Kumar"
              className="border border-stone-900 rounded-3xl"
              width={650}
              // ANIMATION CHANGE: Use whileInView instead of initial/animate for scroll trigger
              initial={{ x: 100, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }} // Changed from animate to whileInView
              transition={{ duration: 1 }} // Removed delay since it's a scroll trigger
            />
          </div>
        </div>

        {/* === TEXT CONTENT SECTION === */}
        <div className="w-full lg:w-1/2">
          <motion.div
            initial="hidden"
            whileInView="visible" // Changed from animate to whileInView
            variants={containerVariants}
            className="flex flex-col items-center lg:items-start mt-10">
            
            <motion.h2
              variants={childVariants}
              className="pb-4 text-4xl tracking-tighter lg:text-8xl">Jeremy Dimasacat
            </motion.h2>
            
            <motion.span 
              variants={childVariants}
              className="bg-gradient-to-r from-stone-300 to-stone-600 bg-clip-text text-3xl tracking-tight text-transparent">Full Stack Developer
            </motion.span>
            
            <motion.p 
              variants={childVariants}
              className="my-2 max-w-lg py-6 text-xl leading-relaxed tracking-tighter">
              {AKO}
            </motion.p>
            
            <motion.a 
              variants={childVariants}
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              download
              className="bg-white rounded-full p-4 text-sm text-stone-800 mb-10">
              Download Resume
            </motion.a>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default Ako