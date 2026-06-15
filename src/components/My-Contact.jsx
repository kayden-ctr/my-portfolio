import { CONTACT } from "../constants";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion"

const headingVariants = {
  initial: { opacity: 0, y: -100 },
  animate: { opacity: 1, y: 0, transition: { duration: 1.5 } }
};

const detailsVariants = {
    initial: { opacity: 0, y: 100 },
    animate: { opacity: 1, y: 0, transition: { duration: 1.5 } }
};

const MyContact = () => {
  return (
    <div className="border-t border-stone-900 pb-20">
      <motion.h2
        variants={headingVariants}
        initial="initial"
        whileInView="animate" 
        className="my-10 text-center text-4xl"
      >
        Get in Touch
      </motion.h2>
      
      <motion.div
        variants={detailsVariants}
        initial="initial"
        whileInView="animate"
        className="text-center tracking-tighter"
      >
        <p className="my-4">
          {CONTACT.address}
        </p>
        <p className="my-4">
          {CONTACT.phoneNo}
        </p>
        <a href="#" className="border-b">
          {CONTACT.email}
        </a>
      </motion.div>
    </div>
  );
};

export default MyContact;