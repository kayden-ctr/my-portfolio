import { MY_PROJECTS } from "../constants"; 
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion"

const headingVariants = {
  initial: { opacity: 0, y: -100 },
  animate: { opacity: 1, y: 0, transition: { duration: 1.5 } }
};

const imageVariants = {
  hidden: { opacity: 0, x: -100 },
  visible: { opacity: 1, x: 0, transition: { duration: 1 } }
};

const detailsVariants = {
  hidden: { opacity: 0, x: 100 },
  visible: { opacity: 1, x: 0, transition: { duration: 1 } }
};

const MyProjects = () => {
  return (
    <div className="pb-4">
      <motion.h2
        variants={headingVariants}
        initial="initial"
        whileInView="animate"
        className="my-20 text-center text-4xl"
      >
        Projects
      </motion.h2>
      
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
      >
        {MY_PROJECTS.map((project, index) => (
          <div key={index} className="mb-8 flex flex-wrap lg:justify-center">
            
            <motion.div
              variants={imageVariants}
              initial="hidden"
              whileInView="visible"
              className="w-full lg:w-1/4"
            >
              <img
                src={project.image}
                width={250}
                height={250}
                alt={project.title}
                className="mb-6 rounded"
              />
            </motion.div>
            
            <motion.div
              variants={detailsVariants}
              initial="hidden"
              whileInView="visible"
              className="w-full max-w-xl lg:w-3/4"
            >
              <h3 className="mb-2 font-semibold text-2xl">{project.title}</h3>
              <p className="mb-4 text-stone-400">{project.description}</p>
              {project.stacks.map((tech, stackIndex) => (
                <span 
                  className="mr-2 rounded bg-stone-900 p-2 text-sm font-medium text-stone-300" 
                  key={stackIndex}
                >
                  {tech}
                </span>
              ))}
            </motion.div>
          </div>
        ))}
      </motion.div>
    </div>
  );
};

export default MyProjects;