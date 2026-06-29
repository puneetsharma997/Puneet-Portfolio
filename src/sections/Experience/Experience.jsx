import "./experience.scss"
import { motion, useScroll } from "framer-motion";
import { fadeIn, staggerContainer } from "../../utils/motion.js";
import SectionHeading from "../../components/common-comps/SectionHeading/SectionHeading.jsx";
import { experience } from "../../utils/constants.js";
import BlurBlob from "../../components/common-comps/BlurBlob/BlurBlob.jsx";
import CustomChips from "../../components/common-comps/CustomChips/CustomChips.jsx";
import { SlideParallex } from "../../components/common-comps/SlideParallex.jsx";
import { useRef } from "react";

const Experience = () => {

  const container = useRef();
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start end', 'end start']
  })

  return (
    <motion.div
      className="experience-container"
      id="experience"
      variants={staggerContainer}
      initial="hidden"
      whileInView="show"
      viewport={{ once: false, amount: 0.25 }}
      ref={container}
    >
      {/* EXPERIENCE CONTENT SECTION */}
      <div className="experience-content" style={{ zIndex: 1 }}>

        {/* Heading  */}
        <motion.div
          variants={fadeIn("down", "tween", 0.1, 0.36)}
          style={{ width: "100%" }}
        >
          <SectionHeading firstHeading="Places I’ve worked" secondHeading="Experience" />
        </motion.div>

        {/* CONTENT */}
        <div className="timeline">
          {experience.map((item, index) => (
            <motion.div
              key={index}
              variants={fadeIn("right", "tween", index * 0.2, 0.4)}
              className="timeline-item"
            >
              {/* LEFT */}
              <div className="timeline-left">
                {index !== experience.length && (
                  <div className="timeline-line" />
                )}

                <div className="timeline-dot" />
              </div>

              {/* RIGHT */}
              <div className="timeline-card">
                <CustomChips data={item.time} />

                <span className="company-name">{item.companyName}</span>

                <span className="role">{item.role}</span>

                <ul>
                  {item.description.map((point, idx) => (
                    <li key={idx}>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Colorful Blur Background Effects */}
        <div className="blur-container">
          <SlideParallex direction="right" progress={scrollYProgress} moveAmount={500}>
            <BlurBlob variant="teal" top="0%" left="70%" width="18rem" height="18rem" />
          </SlideParallex>
        </div>

      </div>
    </motion.div>
  )
}

export default Experience;